const fs = require('fs');
const path = require('path');
const { placeImageMap } = require('../data/placeImages');

const MIN_RECOMMENDATIONS = 6;
const MAX_RECOMMENDATIONS = 10;
const MIN_SCORE = 12;

const INTEREST_SYNONYMS = {
  forts: ['fort', 'forts', 'heritage', 'historical', 'history', 'monuments', 'caves', 'architecture', 'rock-cut'],
  beaches: ['beach', 'beaches', 'coastal', 'seafood', 'marine'],
  trekking: ['trekking', 'hiking', 'trails', 'nature', 'camping', 'trek'],
  wildlife: ['wildlife', 'sanctuary', 'safari', 'tiger', 'forest'],
  temples: ['temples', 'spiritual', 'religious', 'pilgrimage', 'jyotirlinga', 'shrine'],
  waterfalls: ['waterfalls', 'waterfall', 'falls', 'monsoon'],
  food: ['food', 'cuisine', 'seafood', 'wine', 'tasting', 'local food', 'chikki'],
  photography: ['photography', 'scenic', 'viewpoints', 'viewpoint', 'landscape'],
  museums: ['museums', 'history', 'cultural', 'educational', 'caves', 'monuments', 'ancient', 'art'],
  festivals: ['festivals', 'cultural', 'celebration'],
  yoga: ['yoga', 'spiritual', 'meditation', 'wellness'],
  shopping: ['shopping', 'markets', 'bazaar', 'souvenirs'],
  nightlife: ['nightlife', 'urban', 'city'],
  adventure: ['adventure', 'rafting', 'sports', 'water sports', 'diving', 'snorkeling', 'bungee', 'rides'],
  'water sports': ['water sports', 'rafting', 'diving', 'snorkeling', 'jet ski', 'boating', 'kayaking'],
  'local food': ['food', 'cuisine', 'seafood', 'local food', 'wine', 'tasting']
};

class RecommendationService {
  constructor() {
    this.places = this.loadPlaces();
  }

  loadPlaces() {
    try {
      const placesPath = path.join(__dirname, '../data/maharashtraPlaces.json');
      const places = JSON.parse(fs.readFileSync(placesPath, 'utf8'));
      return places.map((place) => ({
        ...place,
        image: placeImageMap[place.name] || place.image
      }));
    } catch (error) {
      console.error('❌ Error loading places:', error);
      return [];
    }
  }

  normalizeText(value) {
    return String(value || '').toLowerCase().trim();
  }

  expandInterestTerms(interest) {
    const key = this.normalizeText(interest);
    const synonyms = INTEREST_SYNONYMS[key] || [];
    return [key, ...synonyms];
  }

  placeMatchesTripType(place, tripType) {
    if (!tripType) return true;
    const typeLower = this.normalizeText(tripType);
    const tags = [...(place.tripTypeTags || []), ...(place.category || [])].map((t) => this.normalizeText(t));

    const directMatch = tags.some((tag) => tag.includes(typeLower) || typeLower.includes(tag));
    if (directMatch) return true;

    const synonyms = {
      spiritual: ['religious', 'temple', 'pilgrimage'],
      nature: ['hill-station', 'wildlife', 'trekking', 'forest', 'scenic', 'lakeside'],
      heritage: ['historical', 'cultural', 'educational', 'fort'],
      adventure: ['water sports', 'rafting', 'backpacking', 'trekking', 'theme park'],
      relaxing: ['peaceful', 'beach', 'peaceful', 'lakeside'],
      luxury: ['luxury', 'premium', 'wine'],
      'road trip': ['scenic', 'drive', 'ghat', 'road'],
      backpacking: ['camping', 'budget', 'adventure']
    };

    const keys = Object.keys(synonyms).filter((k) => typeLower.includes(k) || typeLower === k);
    for (const k of keys) {
      if (tags.some((tag) => synonyms[k].some((s) => tag.includes(s)))) return true;
    }
    return false;
  }

  placeMatchesInterests(place, interests) {
    if (!interests || interests.length === 0) return true;

    const placeInterests = [...(place.interests || []), ...(place.interestTags || []), ...(place.highlights || [])]
      .map((i) => this.normalizeText(i));

    return interests.some((interest) => {
      const terms = this.expandInterestTerms(interest);
      return terms.some((term) =>
        placeInterests.some((pi) => pi.includes(term) || term.includes(pi))
      );
    });
  }

  getRecommendations(mood, userProfile) {
    if (!mood) mood = 'happy';
    if (!userProfile) userProfile = {};

    const {
      tripType,
      budget,
      interests = [],
      duration,
      travelGroup,
      ageGroup
    } = userProfile;

    mood = (mood || 'happy').toLowerCase().trim();

    console.log('🔍 Generating recommendations for:', { mood, userProfile });

    if (!this.places || this.places.length === 0) {
      console.error('❌ No places loaded');
      return [];
    }

    const seenIds = new Set();
    const seenNames = new Set();
    const uniquePlaces = this.places.filter((place) => {
      const id = place.id;
      const name = this.normalizeText(place.name);
      if (seenIds.has(id) || seenNames.has(name)) return false;
      if (id != null) seenIds.add(id);
      if (name) seenNames.add(name);
      return true;
    });

    const scoredPlaces = uniquePlaces.map((place) => {
      let score = 0;
      const reasons = [];

      if (place.moodTags && place.moodTags.some((t) => this.normalizeText(t) === mood)) {
        score += 40;
        reasons.push(`Perfect for ${mood} mood`);
      } else if (place.moodCompatibility && place.moodCompatibility.some((t) => this.normalizeText(t) === mood)) {
        score += 35;
        reasons.push(`Great for ${mood} mood`);
      }

      if (tripType && this.placeMatchesTripType(place, tripType)) {
        score += 30;
        reasons.push(`Great for ${tripType} trips`);
      }

      if (interests.length > 0) {
        const matchedInterests = interests.filter((interest) => {
          const terms = this.expandInterestTerms(interest);
          const placeInterests = [...(place.interests || []), ...(place.interestTags || []), ...(place.highlights || [])]
            .map((i) => this.normalizeText(i));
          return terms.some((term) => placeInterests.some((pi) => pi.includes(term) || term.includes(pi)));
        });
        if (matchedInterests.length > 0) {
          score += matchedInterests.length * 10;
          reasons.push(`Matches interests: ${matchedInterests.join(', ')}`);
        }
      }

      if (budget && this.isBudgetCompatible(place.budgetCompatibility || place.budget, budget)) {
        score += 20;
        reasons.push(`Fits your ${budget} budget`);
      }

      if (duration && place.durationCompatibility) {
        const durationLower = duration.toLowerCase();
        const durationMatch = place.durationCompatibility.some((dur) => {
          const d = dur.toLowerCase();
          return d.includes(durationLower) || durationLower.includes(d) ||
            (durationLower.includes('weekend') && d.includes('2-3')) ||
            (durationLower.includes('day trip') && d.includes('1 day'));
        });
        if (durationMatch) {
          score += 15;
          reasons.push(`Perfect for ${duration} trip`);
        }
      }

      const travelGroupsRaw = place.suitableTravelGroups || place.recommendedFor || [];
      const travelGroups = Array.isArray(travelGroupsRaw) ? travelGroupsRaw : [travelGroupsRaw];
      if (travelGroup && travelGroups.length > 0) {
        const travelGroupLower = travelGroup.toLowerCase();
        const matched = travelGroups.some((g) => {
          const group = String(g).toLowerCase();
          return group === travelGroupLower || group.includes(travelGroupLower);
        });
        if (matched) {
          score += 10;
          reasons.push(`Ideal for ${travelGroup} travel`);
        }
      }

      if (ageGroup && place.suitableAgeGroups?.includes(ageGroup)) {
        score += 5;
        reasons.push(`Suitable for ${ageGroup} age group`);
      }

      return {
        ...place,
        matchScore: score,
        matchPercentage: Math.min(100, Math.round(score)),
        matchReasons: reasons
      };
    });

    let results = scoredPlaces
      .filter((place) => place.matchScore >= MIN_SCORE)
      .sort((a, b) => {
        if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
        const aReasons = (a.matchReasons || []).length;
        const bReasons = (b.matchReasons || []).length;
        if (bReasons !== aReasons) return bReasons - aReasons;
        return (a.id || 0) - (b.id || 0);
      });

    const prioritizeMatches = (list) => {
      if (!tripType && interests.length === 0) return list;

      const strongMatches = list.filter((place) => {
        const tripOk = !tripType || this.placeMatchesTripType(place, tripType);
        const interestOk = interests.length === 0 || this.placeMatchesInterests(place, interests);
        return tripOk && interestOk;
      });

      if (strongMatches.length >= MIN_RECOMMENDATIONS) {
        return strongMatches;
      }

      const tripMatches = tripType
        ? list.filter((place) => this.placeMatchesTripType(place, tripType))
        : [];
      const interestMatches = interests.length > 0
        ? list.filter((place) => this.placeMatchesInterests(place, interests))
        : [];

      const merged = new Map();
      [...strongMatches, ...tripMatches, ...interestMatches, ...list].forEach((place) => {
        if (!merged.has(place.id)) merged.set(place.id, place);
      });

      return Array.from(merged.values()).sort((a, b) => b.matchScore - a.matchScore);
    };

    results = prioritizeMatches(results);

    if (results.length < MIN_RECOMMENDATIONS) {
      const existingIds = new Set(results.map((p) => p.id));
      const backfill = scoredPlaces
        .filter((p) => !existingIds.has(p.id))
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, MIN_RECOMMENDATIONS - results.length)
        .map((place) => ({
          ...place,
          matchReasons: [...(place.matchReasons || []), 'Popular destination in Maharashtra']
        }));
      results = [...results, ...backfill];
    }

    if (results.length === 0) {
      console.log('⚠️ No matches found, returning mood-based places');
      return uniquePlaces
        .filter((place) => {
          const tags = place.moodTags || place.moodCompatibility || [];
          return tags.some((t) => this.normalizeText(t) === mood);
        })
        .slice(0, MAX_RECOMMENDATIONS)
        .map((place) => ({
          ...place,
          matchScore: 50,
          matchPercentage: 50,
          matchReasons: [`Recommended for ${mood} mood`]
        }));
    }

    console.log(`✅ Returning ${Math.min(results.length, MAX_RECOMMENDATIONS)} recommendations`);
    return results.slice(0, MAX_RECOMMENDATIONS);
  }

  isBudgetCompatible(placeBudget, userBudget) {
    const budgetMap = {
      low: ['low', 'budget'],
      budget: ['low', 'budget'],
      medium: ['medium', 'mid-range'],
      'mid-range': ['medium', 'mid-range'],
      high: ['high', 'luxury'],
      luxury: ['high', 'luxury']
    };

    const userBudgetLower = userBudget.toLowerCase();
    const placeBudgetLower = (placeBudget || '').toLowerCase();

    if (budgetMap[userBudgetLower]) {
      return budgetMap[userBudgetLower].includes(placeBudgetLower);
    }

    return true;
  }
}

module.exports = new RecommendationService();
