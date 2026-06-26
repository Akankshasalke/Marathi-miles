// src/components/MoodRecommendation/RecommendationCard.jsx
import React, { useState } from 'react';
import { getPlaceImage } from '../../data/placeImages.js';
import './RecommendationCard.css';

const RecommendationCard = ({ place, matchDetails, onClick }) => {
  const [imageSrc, setImageSrc] = useState(getPlaceImage(place.name, place.image));

  return (
    <div className="recommendation-card" onClick={onClick}>
      <div className="match-badge">
        {matchDetails?.matchPercentage}% Match
      </div>

      <div className="match-reasons">
        {matchDetails?.matchReasons?.map((reason, index) => (
          <span key={index} className="match-reason">✅ {reason}</span>
        ))}
      </div>

      <img
        src={imageSrc}
        alt={place.name}
        className="place-image"
        loading="lazy"
        onError={() => setImageSrc(getPlaceImage(place.name))}
      />

      <div className="place-info">
        <h3 className="place-name">{place.name}</h3>
        <p className="place-location">{place.location}</p>
        <p className="place-description">{place.description}</p>

        <div className="place-details">
          <span className="detail-item">
            <i className="fas fa-wallet"></i>
            {place.budget}
          </span>
          <span className="detail-item">
            <i className="fas fa-clock"></i>
            {place.duration}
          </span>
        </div>

        <div className="interests">
          {place.interests?.slice(0, 3).map((interest, index) => (
            <span key={index} className="interest-tag">{interest}</span>
          ))}
        </div>

        <div className="highlights">
          <strong>Highlights:</strong> {place.highlights?.slice(0, 2).join(' • ')}
        </div>
      </div>

      <button type="button" className="view-details-btn">
        View Detailed Plan <i className="fas fa-arrow-right"></i>
      </button>
    </div>
  );
};

export default RecommendationCard;
