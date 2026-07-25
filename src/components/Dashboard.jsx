export default function Dashboard({ scopeItems, logEntries }) {
  const totalLoggedHours = logEntries.reduce((sum, entry) => sum + entry.hours, 0);
  const extraEntries = logEntries.filter((entry) => !entry.inScope);
  const extraHours = extraEntries.reduce((sum, entry) => sum + entry.hours, 0);

  // Guard against divide-by-zero when nothing has been logged yet
  const creepPercent =
    totalLoggedHours > 0 ? Math.round((extraHours / totalLoggedHours) * 100) : 0;

  const expectedHours = scopeItems.reduce((sum, item) => sum + item.expectedHours, 0);

  function scopeTitleFor(scopeItemId) {
    if (!scopeItemId) return 'Not linked to any scope item';
    const match = scopeItems.find((item) => item.id === scopeItemId);
    return match ? match.title : 'Deleted scope item';
  }

  return (
    <div className="card">
      <h2>Scope creep summary</h2>

      <div className="stats-grid">
        <div className="stat">
          <span className="stat-value">{expectedHours}</span>
          <span className="stat-label">Expected hours (all scope items)</span>
        </div>
        <div className="stat">
          <span className="stat-value">{totalLoggedHours}</span>
          <span className="stat-label">Actual hours logged</span>
        </div>
        <div className="stat">
          <span className="stat-value">{extraHours}</span>
          <span className="stat-label">Hours outside original scope</span>
        </div>
        <div className={`stat ${creepPercent >= 30 ? 'stat-danger' : ''}`}>
          <span className="stat-value">{creepPercent}%</span>
          <span className="stat-label">Scope creep</span>
        </div>
      </div>

      <h3>Extra work not in original scope</h3>
      {extraEntries.length === 0 ? (
        <p className="hint">No scope creep logged yet — every hour tracked matches the original scope.</p>
      ) : (
        <ul className="entry-list">
          {extraEntries.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.description}</strong> — {entry.hours}h
              <span className="entry-meta"> · related to: {scopeTitleFor(entry.scopeItemId)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
