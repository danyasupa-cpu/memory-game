import "./Card.css";
export default function Card({ emoji, isFlipped, isMatched, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`card ${isFlipped ? "flipped" : ""} ${isMatched ? "matched" : ""}`}
    >
      <div className="card-inner">
        <div className="card-front">?</div>
        <div className="card-back">{emoji}</div>
      </div>
    </div>
  );
}
