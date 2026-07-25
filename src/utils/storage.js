const SCOPE_KEY = 'sct_scope_items';
const LOG_KEY = 'sct_log_entries';

export function loadScopeItems() {
  const raw = localStorage.getItem(SCOPE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveScopeItems(items) {
  localStorage.setItem(SCOPE_KEY, JSON.stringify(items));
}

export function loadLogEntries() {
  const raw = localStorage.getItem(LOG_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveLogEntries(entries) {
  localStorage.setItem(LOG_KEY, JSON.stringify(entries));
}
