import { useState, useEffect } from 'react';
import ScopeForm from './components/ScopeForm.jsx';
import WorkLogForm from './components/WorkLogForm.jsx';
import Dashboard from './components/Dashboard.jsx';
import { loadScopeItems, saveScopeItems, loadLogEntries, saveLogEntries } from './utils/storage.js';

export default function App() {
  const [scopeItems, setScopeItems] = useState(() => loadScopeItems());
  const [logEntries, setLogEntries] = useState(() => loadLogEntries());

  useEffect(() => {
    saveScopeItems(scopeItems);
  }, [scopeItems]);

  useEffect(() => {
    saveLogEntries(logEntries);
  }, [logEntries]);

  function addScopeItem(item) {
    setScopeItems((prev) => [...prev, item]);
  }

  function addLogEntry(entry) {
    setLogEntries((prev) => [...prev, entry]);
  }

  function clearAll() {
    if (confirm('This will delete all scope items and logged work. Continue?')) {
      setScopeItems([]);
      setLogEntries([]);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Scope Creep Tracker</h1>
        <p className="subtitle">
          Log what you were assigned, then log what you actually did — see how much of your work
          fell outside the original scope.
        </p>
        {(scopeItems.length > 0 || logEntries.length > 0) && (
          <button className="clear-btn" onClick={clearAll}>
            Clear all data
          </button>
        )}
      </header>

      <main>
        <div className="forms-row">
          <ScopeForm onAdd={addScopeItem} />
          <WorkLogForm scopeItems={scopeItems} onAdd={addLogEntry} />
        </div>

        <Dashboard scopeItems={scopeItems} logEntries={logEntries} />
      </main>
    </div>
  );
}
