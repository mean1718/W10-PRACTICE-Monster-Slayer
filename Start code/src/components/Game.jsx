import React, { useState, useEffect } from "react";
import Entity from "./Entity";
import Log from "./Log";
import GameOver from "./GameOver";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: `attacks and deals ${damage} damage`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal for ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [logs, setLogs] = useState([]);
  const [turn, setTurn] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  // check game over condition
  useEffect(() => {
    if (playerHealth <= 0 || monsterHealth <= 0) setGameOver(true);
  }, [playerHealth, monsterHealth]);
  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  function attackHandler() {
    const playerDamage = getRandomValue(5, 12);
    const monsterDamage = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - playerDamage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));

    setLogs((prev) => [
      createLogAttack(true, playerDamage),
      createLogAttack(false, monsterDamage),
      ...prev,
    ]);

    setTurn((prev) => prev + 1);
  }

  function specialAttackHandler() {
    const damage = getRandomValue(15, 25);
    const monsterDamage = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - damage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));

    setLogs((prev) => [
      createLogAttack(true, damage),
      createLogAttack(false, monsterDamage),
      ...prev,
    ]);

    setTurn((prev) => prev + 1);
  }

  function healHandler() {
    const heal = getRandomValue(8, 20);
    const monsterDamage = getRandomValue(8, 15);

    setPlayerHealth((prev) =>
      Math.min(Math.max(prev + heal - monsterDamage, 0), 100),
    );

    setLogs((prev) => [
      createLogHeal(heal),
      createLogAttack(false, monsterDamage),
      ...prev,
    ]);

    setTurn((prev) => prev + 1);
  }

  function surrenderHandler() {
    setPlayerHealth(0);
  }

  function restartGame() {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setTurn(0);
    setGameOver(false);
  }

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  let winnerText = "";

  if (playerHealth <= 0 && monsterHealth <= 0) {
    winnerText = "Draw";
  } else if (playerHealth <= 0) {
    winnerText = "Monster Wins!";
  } else if (monsterHealth <= 0) {
    winnerText = "Player Wins!";
  }
  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <Entity name="Monster" health={monsterHealth} />
      <Entity name="Player" health={playerHealth} />

      {!gameOver && (
        <section id="controls" className="container">
          <button onClick={attackHandler}>ATTACK</button>
          <button
            onClick={specialAttackHandler}
            disabled={turn === 0 || turn % 3 !== 0}
          >
            {" "}
            SPECIAL !
          </button>
          <button onClick={healHandler}>HEAL</button>
          <button onClick={surrenderHandler}>KILL YOURSELF</button>
        </section>
      )}

      {gameOver && (
        <GameOver
          title="Game Over!"
          winner={winnerText}
          restartGame={restartGame}
        />
      )}

      <Log logs={logs} />
    </>
  );
}

export default Game;
