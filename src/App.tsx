import { useState } from "react";

import "./App.css";
import "./lib/Mine";
import CreateMine from "./lib/Mine";
import MineCell from "./components/MineCell";

const mineData = CreateMine(6);

function App() {
  const [mines, setMines] = useState(mineData);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const showMine = (rowIndex: number, colIndex: number) => {
    let minesCopy = [...mines];
    let row = [...minesCopy[rowIndex]];
    let col = { ...row[colIndex] };
    col.isHiden = false;
    row[colIndex] = col;
    minesCopy[rowIndex] = row;
    setMines(minesCopy);
    if (col.isMine) {
      setIsGameOver(true);
    } else {
      let scoreCopy = score;
      scoreCopy++;
      setScore(scoreCopy);
    }
  };

  const startAgaing = () => {
    setMines(CreateMine(6));
    setIsGameOver(false);
    setScore(0);
  };

  return (
    <>
      <div className="upper_block">
        <h1>Bomb master</h1>

        <div className="result">
          <span> Your score is {score}</span>
          <button onClick={startAgaing}>Start again</button>
        </div>
      </div>

      <div className="mine_field">
        {isGameOver && <div className="game_over">Game Over</div>}

        {mines.map((row, rowIndex) => (
          <div key={rowIndex} className="mine_row">
            {row.map((coll, colIndex) => (
              <MineCell
                showMine={showMine}
                key={colIndex}
                isMine={coll.isMine}
                image={coll.image}
                rowIndex={rowIndex}
                colIndex={colIndex}
                isHiden={coll.isHiden}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
