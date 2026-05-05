import React, { useState } from "react";
import "../styles/GameCard.css";

function GameCard({ game }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="game-card">
      <img src={game.image} alt={game.title} />
      <h3>{game.title}</h3>
      <p>{game.genre}</p>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide Details" : "View Details"}
      </button>

      {showDetails && (
        <div className="game-details">
          <p><strong>Title:</strong> {game.title}</p>
          <p><strong>Genre:</strong> {game.genre}</p>
          <p><strong>Description:</strong> {game.description}</p>
        </div>
      )}
    </div>
  );
}

export default GameCard;
