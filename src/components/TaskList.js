// Practice tasks tick themselves from the user's real trades.
export default function TaskList({ holdings, transactions }) {
  const tx = transactions || [];
  const tasks = [
    ["Make your first purchase", tx.some(t => t.type === "BUY")],
    ["Own 3 different stocks at once", (holdings || []).length >= 3],
    ["Sell a stock", tx.some(t => t.type === "SELL")],
    ["Complete 5 trades", tx.length >= 5]
  ];
  return (
    <>
      <p className="progress-text">{tasks.filter(t => t[1]).length} of {tasks.length} completed</p>
      <ul className="task-list">
        {tasks.map(([text, done]) => (
          <li key={text} className={done ? "completed" : ""}>
            <span className="task-circle">{done ? "✓" : ""}</span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
