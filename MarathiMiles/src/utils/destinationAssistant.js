const destinationKnowledge = {
  'Murud-Janjira': {
    description: 'Historic sea fort and pristine beach on the Konkan coast — home to the unconquered Janjira Fort',
    food: ['Malvani fish curry', 'Prawns fry & surmai', 'Sol kadhi', 'Kokum sherbet', 'Modak & ukadiche modak'],
    festivals: ['Ganesh Chaturthi', 'Ram Navami at Janjira Fort', 'Konkan Beach Festival', 'Holi on Murud Beach'],
    attractions: ['Janjira Fort (boat ride)', 'Murud Beach', 'Kasa Fort', 'Padmadurg Fort ruins', 'Kashid Beach (nearby)'],
    tips: ['Take a boat to Janjira Fort — check tide timings', 'Visit Oct–May for pleasant weather', 'Carry sunscreen and hats', 'Book boat rides early morning', 'Combine with Kashid Beach for a full day'],
    localInfo: 'Raigad district, ~165 km from Mumbai. Janjira is the only major sea fort never conquered by Shivaji Maharaj.',
    weather: 'Coastal — hot & humid Mar–Jun, pleasant Oct–Feb, moderate monsoon Jun–Sep',
    shopping: ['Konkani masalas', 'Dried fish & pickles', 'Cashews', 'Kokum products', 'Local handicrafts'],
    reach: 'By road: Mumbai–Alibaug–Murud (~165 km, 4–5 hrs). By train: Roha or Mangaon, then taxi. By ferry: Alibaug to Murud coast.'
  },
  'Matheran': {
    description: 'Asia\'s only automobile-free hill station near Mumbai',
    food: ['Parsi cuisine', 'Maharashtrian thali', 'Chicken cafreal', 'Sizzlers', 'Chikki'],
    festivals: ['Matheran Monsoon Festival', 'Hill Station Music Festival'],
    attractions: ['Charlotte Lake', 'Echo Point', 'Sunset Point', 'One Tree Hill', 'Panorama Point'],
    tips: ['Wear comfortable walking shoes', 'No vehicles — horses or walk only', 'Best time: Oct–Feb', 'Toy train from Neral is scenic'],
    localInfo: 'Raigad district, 90 km from Mumbai. Altitude ~800 m.',
    weather: 'Pleasant year-round, misty in monsoon',
    shopping: ['Chikki', 'Leather goods', 'Honey', 'Local handicrafts'],
    reach: 'Train to Neral, then toy train or taxi to Matheran. Road via Karjat–Matheran (cars stop at Dasturi Naka).'
  },
  'Lonavala': {
    description: 'Popular hill station between Mumbai and Pune, famous for waterfalls and chikki',
    food: ['Chikki (peanut brittle)', 'Fried Maggi at viewpoints', 'Roasted corn', 'Hot chocolate', 'Mapro strawberry products'],
    festivals: ['Monsoon Magic Festival', 'Lonavala Food Festival'],
    attractions: ['Tiger\'s Leap', 'Bushi Dam', 'Rajmachi Fort', 'Karla & Bhaja Caves', 'Lion\'s Point'],
    tips: ['Visit monsoon for waterfalls', 'Try Mapro Garden', 'Wear trekking shoes for forts', 'Weekends are crowded'],
    localInfo: 'Pune district, ~106 km from Mumbai, in the Sahyadri ranges.',
    weather: 'Cool and pleasant; heavy rain in monsoon',
    shopping: ['Chikki varieties', 'Chocolate fudge', 'Mapro products', 'Strawberry items'],
    reach: 'Mumbai–Pune Expressway; Lonavala railway station on Central Line. Buses from Mumbai & Pune.'
  },
  'Alibaug': {
    description: 'Coastal town near Mumbai known for beaches and historic forts',
    food: ['Fresh seafood', 'Malvani fish curry', 'Kokum sherbet', 'Prawns fry', 'Sol kadhi'],
    festivals: ['Beach Festival', 'Seafood Carnival', 'Ganesh Chaturthi'],
    attractions: ['Alibaug Beach', 'Kolaba Fort', 'Kashid Beach', 'Nagaon Beach', 'Murud-Janjira (nearby)'],
    tips: ['Water sports at Nagaon', 'Visit Kolaba Fort at low tide', 'Try local seafood', 'Ferry from Gateway of India saves road time'],
    localInfo: 'Raigad district, ~95 km from Mumbai by road or ferry.',
    weather: 'Hot & humid in summer; pleasant Oct–Feb',
    shopping: ['Seafood pickles', 'Kokum products', 'Cashews', 'Coastal handicrafts'],
    reach: 'Ferry from Gateway of India to Mandwa/Alibaug (~1 hr). By road via Panvel–Pen–Alibaug.'
  },
  'Pune': {
    description: 'Cultural capital of Maharashtra with history, food, and education',
    food: ['Misal Pav', 'Puran Poli', 'Bakarwadi', 'Vada Pav', 'Puneri thali'],
    festivals: ['Ganesh Chaturthi', 'Pune International Film Festival', 'Pune Festival'],
    attractions: ['Shaniwar Wada', 'Aga Khan Palace', 'Sinhagad Fort', 'Khadakwasla Dam', 'Osho Garden'],
    tips: ['Explore old city lanes', 'Try street food at FC Road', 'Visit during Ganesh festival', 'Book Sinhagad trek early morning'],
    localInfo: '~150 km from Mumbai, known as Oxford of the East.',
    weather: 'Pleasant climate; hot summers (Apr–Jun), mild winters',
    shopping: ['Puneri pagdi', 'Chitale & Kayani bakery', 'Paithani sarees', 'Tilak Road markets'],
    reach: 'Mumbai–Pune Expressway (~3 hrs). Pune Junction well connected by train from all major cities.'
  },
  'Nashik': {
    description: 'Wine capital of India — vineyards, temples, and scenic Sahyadri hills',
    food: ['Misal Pav', 'Vada Pav', 'Wine-paired meals at vineyards', 'Grape products', 'Thali at local dhabas'],
    festivals: ['Grape Harvest Festival', 'Sula Fest (Jan)', 'Kumbh Mela (every 12 years at Trimbakeshwar)', 'Ganesh Chaturthi'],
    attractions: ['Sula Vineyards', 'York Winery', 'Pandu Lena Caves', 'Trimbakeshwar Jyotirlinga', 'Mangi-Tungi hills', 'Saptashrungi Devi'],
    tips: ['Book vineyard tours in advance', 'Best wine season Oct–Mar', 'Carry ID for wine tasting', 'Combine temple visit with vineyard day trip'],
    localInfo: 'Nashik district, ~165 km from Mumbai. Major pilgrimage and wine tourism hub.',
    weather: 'Warm summers, pleasant Oct–Feb, moderate monsoon',
    shopping: ['Nashik wine', 'Grape juice', 'Local handicrafts', 'Temple prasad items'],
    reach: 'Mumbai–Nashik highway (~3.5 hrs). Nashik Road railway station. MSRTC buses from Mumbai & Pune.'
  },
  'Mahabaleshwar': {
    description: 'Queen of hill stations — strawberry farms, viewpoints, and misty valleys',
    food: ['Strawberry with cream', 'Corn on the cob', 'Mapro products', 'Mulberry & raspberry items', 'Local Maharashtrian thali'],
    festivals: ['Strawberry Festival (Mar–Apr)', 'Monsoon tourism season', 'Christmas at hill resorts'],
    attractions: ['Arthur\'s Seat', 'Venna Lake', 'Mapro Garden', 'Wilson Point (sunrise)', 'Pratapgad Fort (nearby)', 'Elephant\'s Head Point'],
    tips: ['Carry light jacket — evenings are cool', 'Book hotels early for long weekends', 'Try fresh strawberries Dec–Mar', 'Visit Mapro for factory outlet shopping'],
    localInfo: 'Satara district, ~120 km from Pune, ~260 km from Mumbai.',
    weather: 'Cool year-round; best Oct–Jun; heavy monsoon Jul–Sep',
    shopping: ['Strawberry products', 'Mapro jams & syrups', 'Honey', 'Wooden toys'],
    reach: 'Via Pune–Satara–Mahabaleshwar road. Wathar or Satara railway, then taxi. State buses from Pune & Mumbai.'
  },
  'Panchgani': {
    description: 'Peaceful hill station with Table Land plateau and colonial charm',
    food: ['Strawberry cream', 'Local corn', 'Mapro snacks', 'Gujarati & Maharashtrian thali', 'Fresh fruit juices'],
    festivals: ['Strawberry Festival', 'Summer camp season', 'Monsoon hill festivals'],
    attractions: ['Table Land', 'Sydney Point', 'Parsi Point', 'Dhom Dam', 'Rajpuri Caves', 'Pratapgad Fort (nearby)'],
    tips: ['Table Land is Asia\'s second-largest plateau', 'Less crowded than Mahabaleshwar', 'Great for families and students', 'Combine with Mahabaleshwar (45 min drive)'],
    localInfo: 'Satara district, near Mahabaleshwar at ~1,293 m altitude.',
    weather: 'Pleasant Oct–May; lush green in monsoon',
    shopping: ['Strawberry products', 'Mapro items', 'Local jams', 'Handmade crafts'],
    reach: 'Same route as Mahabaleshwar. Wathar/Satara station + taxi. Buses from Pune.'
  },
  'Chikhaldara': {
    description: 'Only coffee-growing region in Maharashtra — wildlife, waterfalls, misty ghats',
    food: ['Local tribal cuisine', 'Maharashtrian thali', 'Fresh coffee', 'Corn & bhakri', 'Forest honey'],
    festivals: ['Melghat Wildlife Week', 'Monsoon tourism', 'Local tribal fairs'],
    attractions: ['Melghat Tiger Reserve', 'Semadoh Lake', 'Panchbol Point', 'Gavilgad Fort', 'Bhima-Kund', 'Coffee plantations'],
    tips: ['Best Oct–Feb for wildlife', 'Carry warm clothes in winter', 'Book Melghat safari in advance', 'Ghat roads are winding — drive carefully'],
    localInfo: 'Amravati district, Vidarbha region, ~760 km from Mumbai.',
    weather: 'Cool and misty; best Oct–Jun; heavy monsoon',
    shopping: ['Chikhaldara coffee', 'Tribal handicrafts', 'Honey', 'Bamboo products'],
    reach: 'Amravati–Paratwada–Chikhaldara road. Amravati railway station (~100 km). MSRTC buses from Amravati.'
  },
  'Raigad Fort': {
    description: 'Capital of Chhatrapati Shivaji Maharaj\'s Maratha Empire',
    food: ['Pithla-bhakri at base village', 'Kanda bhaji', 'Poha', 'Local village thali at Pachad/Mahad'],
    festivals: ['Shivaji Jayanti (Feb)', 'Raigad Festival', 'Independence Day flag ceremony'],
    attractions: ['Shivaji Maharaj Samadhi', 'Throne of Shivaji', 'Mena Darwaja', 'Takmak Tok cliff', 'Ropeway to fort'],
    tips: ['Ropeway saves 2–3 hr climb', 'Start early to avoid afternoon heat', 'Wear trekking shoes', 'Carry water — limited shops on fort'],
    localInfo: 'Raigad district, ~170 km from Mumbai. Fort at 820 m elevation.',
    weather: 'Cool on fort; best Oct–Feb; windy at Takmak Tok',
    shopping: ['Miniature fort models', 'Saffron flags', 'Local honey', 'Brass artifacts at Pachad'],
    reach: 'Mumbai–Pune Expressway to Mahad, then Pachad base. Ropeway from base (~2 min) or trek ~1,500 steps.'
  }
};

const normalizeDestinationName = (name = '') =>
  name.replace(/^Multi-destination:\s*/i, '').split(',')[0].trim();

const findKnowledge = (destination) => {
  const normalized = normalizeDestinationName(destination);
  if (destinationKnowledge[normalized]) return destinationKnowledge[normalized];

  const key = Object.keys(destinationKnowledge).find(
    (k) => normalized.toLowerCase().includes(k.toLowerCase()) ||
           k.toLowerCase().includes(normalized.toLowerCase())
  );
  return key ? destinationKnowledge[key] : null;
};

export const buildDestinationContext = (destination, placeData = {}) => {
  const base = findKnowledge(destination) || {};
  const highlights = placeData.detailedHighlights?.map((h) => h.name) ||
    placeData.highlights ||
    base.attractions ||
    [];

  return {
    description: placeData.description || base.description || 'A wonderful destination in Maharashtra',
    food: base.food || ['Local Maharashtrian cuisine', 'Street food specialties', 'Regional thali'],
    festivals: base.festivals || ['Ganesh Chaturthi', 'Local cultural festivals', 'Seasonal fairs'],
    attractions: highlights.length ? highlights : (base.attractions || ['Main tourist spots', 'Local landmarks']),
    tips: base.tips || [
      `Best season: ${placeData.bestSeason || 'October to March'}`,
      'Carry comfortable walking shoes',
      'Book accommodation in advance during peak season'
    ],
    localInfo: base.localInfo || `${placeData.location || 'Maharashtra'} — ${placeData.description || 'a popular travel destination'}`,
    weather: base.weather || placeData.weatherTips || `Best visited during ${placeData.bestSeason || 'October to March'}`,
    shopping: base.shopping || ['Local handicrafts', 'Regional snacks', 'Traditional souvenirs'],
    bestSeason: placeData.bestSeason || 'October to March',
    packingList: placeData.packingList || [],
    reach: base.reach || null,
    transportOptions: placeData.transportOptions || []
  };
};

const formatTransport = (ctx, dest, fromCity) => {
  if (ctx.transportOptions?.length) {
    return ctx.transportOptions.map((t) => {
      const mode = t.mode || t.type || 'Transport';
      const cost = t.costPerKm ? ` (~₹${t.costPerKm}/km)` : '';
      const time = t.durationPer100Km ? `, ~${t.durationPer100Km} hr per 100 km` : '';
      return `• ${mode}${cost}${time}`;
    }).join('\n');
  }
  if (ctx.reach) return `• ${ctx.reach}`;
  return `• By road from ${fromCity} via state highways\n• By train to nearest station, then taxi/bus\n• MSRTC buses available from major cities`;
};

export const generateAssistantResponse = (userMessage, destination, placeData = {}, userLocation = null) => {
  const lowerMessage = userMessage.toLowerCase();
  const ctx = buildDestinationContext(destination, placeData);
  const dest = normalizeDestinationName(destination) || destination;
  const fromCity = userLocation?.city || 'Mumbai';

  if (lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('restaurant') || lowerMessage.includes('specialt') || lowerMessage.includes('cuisine')) {
    return `🍽️ Food in ${dest}:\n${ctx.food.map((item) => `• ${item}`).join('\n')}\n\nMust try: ${ctx.food[0]}!`;
  }

  if (lowerMessage.includes('festival') || lowerMessage.includes('event') || lowerMessage.includes('celebration') || lowerMessage.includes('happening')) {
    return `🎉 Festivals & events in ${dest}:\n${ctx.festivals.map((fest) => `• ${fest}`).join('\n')}\n\nBest season: ${ctx.bestSeason}`;
  }

  if (lowerMessage.includes('tip') || lowerMessage.includes('advice') || lowerMessage.includes('suggestion')) {
    return `💡 Travel tips for ${dest}:\n${ctx.tips.map((tip) => `• ${tip}`).join('\n')}`;
  }

  if (lowerMessage.includes('weather') || lowerMessage.includes('climate') || lowerMessage.includes('forecast')) {
    return `🌤️ Weather in ${dest}:\n${ctx.weather}\n\nBest time to visit: ${ctx.bestSeason}`;
  }

  if (lowerMessage.includes('shop') || lowerMessage.includes('buy') || lowerMessage.includes('souvenir')) {
    return `🛍️ Shopping in ${dest}:\n${ctx.shopping.map((item) => `• ${item}`).join('\n')}\n\nLocal specialty: ${ctx.shopping[0]}`;
  }

  if (lowerMessage.includes('attraction') || lowerMessage.includes('visit') || lowerMessage.includes('top') || lowerMessage.includes('see') || lowerMessage.includes('place')) {
    const details = placeData.detailedHighlights?.length
      ? placeData.detailedHighlights.map((h) => `• ${h.name}${h.description ? ` — ${h.description}` : ''}`).join('\n')
      : ctx.attractions.map((att) => `• ${att}`).join('\n');
    return `🏞️ Top attractions in ${dest}:\n${details}\n\nDon't miss: ${ctx.attractions[0]}`;
  }

  if (lowerMessage.includes('reach') || lowerMessage.includes('how to get') || lowerMessage.includes('transport') || lowerMessage.includes('travel to')) {
    return `📍 How to reach ${dest} from ${fromCity}:\n${formatTransport(ctx, dest, fromCity)}\n\nTip: Check MSRTC / IRCTC for latest schedules.`;
  }

  if (lowerMessage.includes('hotel') || lowerMessage.includes('stay') || lowerMessage.includes('accommodation') || lowerMessage.includes('where to stay')) {
    const budgetHint = placeData.budget || placeData.budgetCompatibility || 'mid-range';
    return `🏨 Where to stay in ${dest}:\n• Budget: ₹800–1,500/night\n• Mid-range: ₹2,000–4,500/night\n• Luxury: ₹5,000+/night\n\nYour trip budget (${budgetHint}) works well with advance booking.\nTip: Book 1–2 weeks ahead during ${ctx.bestSeason}.`;
  }

  if (lowerMessage.includes('local') || lowerMessage.includes('about') || lowerMessage.includes('information') || lowerMessage.includes('tell me')) {
    return `ℹ️ About ${dest}:\n${ctx.description}\n\n📍 ${ctx.localInfo}\n\nBest season: ${ctx.bestSeason}`;
  }

  if (lowerMessage.includes('pack')) {
    const items = ctx.packingList.length ? ctx.packingList : ['Comfortable clothes', 'Sunscreen', 'Water bottle', 'Camera', 'Light jacket (hills)'];
    return `🎒 Packing list for ${dest}:\n${items.map((item) => `• ${item}`).join('\n')}`;
  }

  return `I can help you explore ${dest}! Try asking about:\n• 🍽️ Local food specialties\n• 🏞️ Top attractions\n• 🎉 Festivals & events\n• 🌤️ Weather & best season\n• 🛍️ Shopping\n• 📍 How to reach\n• 🏨 Hotels & stays\n• 💡 Travel tips\n\nOr tap a quick question below!`;
};
