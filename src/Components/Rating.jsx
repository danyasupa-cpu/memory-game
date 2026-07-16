export default function Rating({ rating }) {
  const sorted = [...rating].sort((a, b) => a.time - b.time);
  return (
    <div className="rt">
      <ul className="rt-list">
        {sorted.map((r) => (
          <div className="rt-list__group">
            <p className="rt-time">Время - {r.time}</p>
            <p className="rt-moves">Ходы - {r.moves}</p>
            <p className="rt-date">Дата - {r.date}</p>
          </div>
        ))}
      </ul>
    </div>
  );
}
