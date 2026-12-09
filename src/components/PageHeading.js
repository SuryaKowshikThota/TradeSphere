export default function PageHeading({ title, sub, children }) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
      <div className="heading-buttons">
        <span className="mode-badge">Practice mode</span>
        {children}
      </div>
    </div>
  );
}
