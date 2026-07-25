import { useState } from 'react';

export default function WorkLogForm({ scopeItems, onAdd }) {
  const [scopeItemId, setScopeItemId] = useState('');
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState('');
  const [inScope, setInScope] = useState(true);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!description.trim()) {
      setError('Describe what work you actually did.');
      return;
    }
    const hoursNum = Number(hours);
    if (!hours || isNaN(hoursNum) || hoursNum <= 0) {
      setError('Hours spent must be a number greater than 0.');
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      scopeItemId: scopeItemId || null,
      description: description.trim(),
      hours: hoursNum,
      inScope,
      createdAt: new Date().toISOString(),
    });

    setDescription('');
    setHours('');
    setInScope(true);
    setError('');
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Log actual work</h2>
      <p className="hint">What did you really end up doing?</p>

      <label>
        Linked scope item (optional)
        <select value={scopeItemId} onChange={(e) => setScopeItemId(e.target.value)}>
          <option value="">No linked scope item</option>
          {scopeItems.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </label>

      <label>
        What did you do
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Built the missing admin module"
        />
      </label>

      <label>
        Hours spent
        <input
          type="number"
          min="0"
          step="0.5"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          placeholder="e.g. 3"
        />
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={inScope}
          onChange={(e) => setInScope(e.target.checked)}
        />
        This was part of the original scope
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit">Log work</button>
    </form>
  );
}
