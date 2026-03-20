import React from "react";

const GameOver = ({ title, winner,restartGame }) => {
  return (
    <section id="game-over" className="container">
      <h2>{title}</h2>
      <h3>{winner}</h3>
      <button onClick={restartGame}>Start New Game</button>
    </section>
  );
};

export default GameOver;
