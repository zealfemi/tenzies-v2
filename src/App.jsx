import { useState, useEffect, useRef } from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const gameWon =
    dice.every((die) => die.isHeld === true) &&
    dice.every((die) => die.value === dice[0].value);
  const newGameFocus = useRef(null);

  useEffect(() => {
    if (gameWon && newGameFocus != null) {
      newGameFocus.current.focus();
    }
  }, [gameWon]);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => {
      return {
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid(),
      };
    });
  }

  function rollAllDice() {
    if (!gameWon) {
      setDice((prevDice) => {
        return prevDice.map((die) => {
          return die.isHeld
            ? die
            : { ...die, value: Math.ceil(Math.random() * 6) };
        });
      });
    } else {
      setDice(generateAllNewDice);
    }
  }

  function hold(id) {
    setDice((prevDice) => {
      return prevDice.map((die) => {
        return die.id === id ? { ...die, isHeld: !die.isHeld } : die;
      });
    });
  }

  const diceEl = dice.map((dieObj) => {
    return (
      <Die
        value={dieObj.value}
        isHeld={dieObj.isHeld}
        key={dieObj.id}
        id={dieObj.id}
        hold={hold}
      />
    );
  });

  return (
    <main>
      {gameWon && <Confetti />}
      <div aria-live="polite" className="sr-only">
        {gameWon && (
          <p>Congratulations! You won! Press "New Game" to start again.</p>
        )}
      </div>
      <h1 className="title">{gameWon ? "Game Won!" : "Tenzies"}</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>

      <div className="dice-container">{diceEl}</div>
      <button className="roll-dice" onClick={rollAllDice} ref={newGameFocus}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
