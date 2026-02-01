import { useEffect, useState, useRef } from "react";
import { useGameStore } from "./store";

function Start() {
  const time = useGameStore((state) => state.time); 
  const updateTime = useGameStore((state) => state.setTime); 
  const words = ["apple", "ball", "cat", "dog"];
  const [page, setPage] = useState(false);
  const [rule, setRule] = useState("");
  const [color, setColor] = useState("black");
  const [score, setScore] = useState(0);
  const [result, setResult] = useState("");
  const [play, setPlay] = useState(false);

  // Ref to measure parent container
  const matrixRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(0);
  const [rows, setRows] = useState(0);

  // Calculate matrix dimensions after mount
  useEffect(() => {
    if (matrixRef.current) {
      const parentWidth = matrixRef.current.offsetWidth;
      const parentHeight = matrixRef.current.offsetHeight;
      const cellSize = 100;
      const gap = 10; // Tailwind gap-2 = 0.5rem ≈ 8px, adjust as needed

      const n = Math.floor((parentWidth) / (cellSize + gap));
      const m = Math.floor((parentHeight) / (cellSize + gap));

      setCols(n);
      setRows(m);
    }
  }, []);

  // Generate random positions
  function getRandomCell(used: Set<number>) {
    if (used.size >= rows * cols) return { row: 1, col: 1 };
    let index;
    do {
      index = Math.floor(Math.random() * rows * cols);
    } while (used.has(index));
    used.add(index);
    return {
      row: Math.floor(index / cols) + 1,
      col: (index % cols) + 1,
    };
  }

  const [positions, setPositions] = useState(() => {
    const used: Set<number> = new Set();
    return words.map(() => getRandomCell(used));
  });

  function resetPositions() {
    const used: Set<number> = new Set();
    const newPositions = words.map(() => getRandomCell(used));
    setPositions(newPositions);
  }

  const restart = () => {
    setResult("");
    setColor("black");
    setPage(false);
    setScore(0);
    setRule("");
    updateTime(5);
    setPlay(false);
    resetPositions();
  };

  const handleFill = () => {
    setPage(true);
    setTimeout(() => {
      setPage(false);
      const index = Math.floor(Math.random() * words.length);
      setRule(words[index]);
      setColor("white");
      setPlay(true);
    }, 2000);
  };

  const handleScore = (clickedValue: string) => {
    if (clickedValue === rule) {
      setScore(score + 1);
      setResult("correct");
    } else {
      setResult("wrong");
    }
  };

  useEffect(() => {
    if (time > 0) {
      const timer = setTimeout(() => {
        updateTime(time - 1);
      }, 1000);
      if (time === 1) {
        handleFill();
      }
      return () => clearTimeout(timer);
    }
  }, [time]);

  return (
    <>
      {page ? (
        <div className="fill"></div>
      ) : (
        <div>
          <div className="flex flex-col">
          <p className="mb-4 mx-auto">Memorize the words you see, after the timer ends find the asked word</p>
          <p className="mb-4 text-xl m-auto">{play && "Find the Word: "} <b>{rule}</b></p>
          <p className="mb-4 m-auto">{!play && time}</p>
          </div>
          <div
            ref={matrixRef}
            className="matrixContainer grid gap-2 bg-[url('../img1.jpg')] bg-cover bg-center w-[80vw] h-[75vh]"
            style={{
              gridTemplateColumns: `repeat(auto-fill, 100px)`,
              gridAutoRows: `100px`,
            }}
          >
            {words.map((word, i) => (
              <p key={word}
                onClick={play ? () => handleScore(word) : undefined}
                className="flex items-center justify-center font-bold text-white cursor-pointer rounded-lg"
                style={{
                  gridRow: positions[i].row,
                  gridColumn: positions[i].col,
                  backgroundColor: color,
                }}
              >
                {word}
              </p>
            ))}
          </div>
        </div>
      )}

      {result && (
        <div className="bg-gray-800 w-full h-full top-0 left-0 fixed flex flex-col items-center justify-center">
          <p className="mb-4 text-2xl">{result}</p>
          <p className="mb-4 text-2xl">Score: {score}</p>
          <button onClick={restart}>Restart</button>
        </div>
      )}
    </>
  );
}

export default Start;
