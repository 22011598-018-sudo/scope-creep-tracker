import { useState } from 'react';

export default function ScopeForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [expectedHours, setExpectedHours] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }
    const hoursNum = Number(expectedHours);
    if (!expectedHours || isNaN(hoursNum) || hoursNum <= 0) {
      setError('Expected hours must be a number greater than 0.');
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      expectedHours: hoursNum,
      description: description.trim(),
      createdAt: new Date().toISOString(),
    });

    setTitle('');
    setExpectedHours('');
    setDescription('');
    setError('');
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add assigned scope</h2>
      <p className="hint">What was the task you were actually given?</p>

      <label>
        Task title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Merge frontend components"
        />
      </label>

      <label>
        Expected hours
        <input
          type="number"
          min="0"
          step="0.5"
          value={expectedHours}
          onChange={(e) => setExpectedHours(e.target.value)}
          placeholder="e.g. 4"
        />
      </label>

      <label>
        Description (optional)
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What exactly was in scope?"
          rows={2}
        />
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit">Add scope item</button>
    </form>
  );
}
