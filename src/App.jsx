import { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage.js';
import NoteList from './components/NoteList/NoteList.jsx';
import NoteForm from './components/NoteForm/NoteForm.jsx';
import './styles/App.css';

/**
 * Root application component.
 * Demonstrates LocalStorage persistence via the useLocalStorage hook.
 */
function App() {
  const [notes, setNotes] = useLocalStorage('app_notes', []);
  const [filter, setFilter] = useState('');

  const addNote = (text) => {
    const newNote = {
      id: crypto.randomUUID(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const clearAll = () => setNotes([]);

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Empty test repository</h1>
        <p className="app__subtitle">
          Persistent notes — powered by{' '}
          <code>localStorage</code>
        </p>
      </header>

      <main className="app__main">
        <NoteForm onAdd={addNote} />

        {notes.length > 0 && (
          <div className="app__toolbar">
            <input
              className="app__search"
              type="search"
              placeholder="Search notes…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Search notes"
            />
            <button
              className="btn btn--ghost btn--sm"
              onClick={clearAll}
              aria-label="Clear all notes"
            >
              Clear all
            </button>
          </div>
        )}

        <NoteList notes={filteredNotes} onDelete={deleteNote} />

        {notes.length === 0 && (
          <p className="app__empty">
            No notes yet. Add one above to get started!
          </p>
        )}
      </main>

      <footer className="app__footer">
        <p>
          {notes.length} note{notes.length !== 1 ? 's' : ''} stored
          locally
        </p>
      </footer>
    </div>
  );
}

export default App;
