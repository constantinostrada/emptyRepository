import { useState } from 'react';
import './NoteForm.css';

/**
 * Controlled form for creating a new note.
 *
 * @param {{ onAdd: (text: string) => void }} props
 */
function NoteForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <textarea
        className="note-form__input"
        placeholder="Write a note…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit(e);
        }}
        rows={3}
        aria-label="Note content"
        maxLength={1000}
      />
      <div className="note-form__footer">
        <span className="note-form__count">{text.length} / 1000</span>
        <button
          className="btn btn--primary"
          type="submit"
          disabled={!text.trim()}
        >
          Add note
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
