import { useState } from "react";
import Card from "./Components/Card";
import { useEffect } from "react";
import Rating from "./Components/Rating";

export default function App() {
  const [time, setTime] = useState(0);
  const [isTimeRunning, setIsTimeRunning] = useState(false);
  const EMOJI = ["🦥", "🦨", "🦙", "🐫", "🐄", "🦘", "🐖", "🐱"];
  const [cards, setCards] = useState(createCards());
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isWin, setIsWin] = useState(false);
  const [rating, setRating] = useState(() => {
    const saved = localStorage.getItem("memoryRating");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    console.log(rating);
  }, []);

  useEffect(() => {
    if (cards.length === 0) return;
    const allMatched = cards.every((card) => card.isMatched);
    if (allMatched && !isWin) {
      setIsWin(true);
      setIsTimeRunning(false);
      const newResult = { time, moves, date: new Date().toLocaleString() };
      const updatedRating = [...rating, newResult];

      setRating(updatedRating);
      localStorage.setItem("memoryRating", JSON.stringify(updatedRating));
    }
  }, [cards, isWin, time, moves]);

  useEffect(() => {
    if (isTimeRunning) {
      let interval;
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isTimeRunning]);

  useEffect(() => {
    if (flipped.length === 1 && !isTimeRunning) {
      setIsTimeRunning(true);
    }
  }, [flipped]);
  useEffect(() => {
    if (flipped.length !== 2) return;
    setMoves((prev) => prev + 1);
    const [firstId, secondId] = flipped;
    const firstCard = cards.find((c) => c.id === firstId);
    const secondCard = cards.find((c) => c.id === secondId);

    if (firstCard.emoji !== secondCard.emoji) {
      setTimeout(() => setFlipped([]), 1000);
    } else {
      setCards((prev) =>
        prev.map((card) =>
          card.id === firstId || card.id === secondId
            ? { ...card, isMatched: true }
            : card,
        ),
      );
      setFlipped([]);
    }
  }, [flipped]);

  function createCards() {
    return [...EMOJI, ...EMOJI]
      .sort(() => Math.random() - 0.5) //перемешиваем
      .map((emoji, i) => ({
        id: i,
        emoji: emoji,
        isFlipped: false,
        isMatched: false,
      }));
  }

  function handleFlip(id) {
    if (flipped.length === 2) return;
    if (flipped.includes(id)) return;

    setFlipped((prev) => [...prev, id]);
  }

  function handleNewGame() {
    setCards(createCards());
    setFlipped([]);
    setMoves(0);
    setTime(0);
    setIsTimeRunning(false);
    setIsWin(false);
  }

  return (
    <div className="main">
      <div></div>
      <div>
        Сделано шагов <p>{moves}</p>
        Время - {time}
        <div className="game">
          {moves > 40 || time > 80 ? (
            <div className="overlay">
              <p className="lose">ПРОИГРЫШ</p>
            </div>
          ) : (
            <></>
          )}

          {isWin ? (
            <div className="overlay">
              <p className="win">ПОБЕДА</p>
            </div>
          ) : (
            <></>
          )}

          {cards.map((card) => {
            return (
              <Card
                {...card}
                isFlipped={flipped.includes(card.id)}
                onClick={() => handleFlip(card.id)}
              ></Card>
            );
          })}
        </div>
        <div className="main__rating">
          <Rating rating={rating}></Rating>
        </div>
      </div>
    </div>
  );
}
