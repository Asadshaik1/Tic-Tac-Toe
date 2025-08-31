import React, { useState } from 'react';
import "./index.css";
import "./static/style/main.css";

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(sq) {
  for (const [a, b, c] of LINES) {
    if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) return sq[a];
  }
  return null;
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));

  // even number of filled squares -> X's turn
  const xIsNext = squares.filter(Boolean).length % 2 === 0;

  const winner = calculateWinner(squares);
  const isFull = squares.every(Boolean);


  let status = "";
  if (winner) {
    status = `Winner: ${winner}`;            // likely already matches test
  } else if (isFull) {
    status = "Tie";                     // was "Tie."
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`; // was "Next Player: ..."
  }


  function handleClick(i) {
    if (winner || squares[i]) return;
    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    setSquares(next);
  }

  function reset() {
    setSquares(Array(9).fill(null));
  }

  return (
    <div className="game">
      <div className="status">{status}</div>

      <div className="board">
        {squares.map((val, i) => (
          <button key={i} className="square" onClick={() => handleClick(i)}>
            {val}
          </button>
        ))}
      </div>

      <button className="reset" onClick={reset}>Reset</button>
    </div>
  );
}
