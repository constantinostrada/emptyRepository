import './NoteCard.css';

/**
 * Displays a single note with its creation timestamp and a delete button.
 *
 * @param {{ note: {id: string, text: string, createdAt: string}, onDelete: (id: string) => void }} props
 */
function NoteCard({ note, onDelete }) {
  const formattedDate = new Intl.DateTimeFormat(navigator.language, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(note.createdAt));

  return (
    <article className="note-card">
      <p className="note-card__text">{note.text}</p>
      <footer className="note-card__footer">
        <time className="note-card__date" dateTime={note.createdAt}>
          {formattedDate}
        </time>
        <button
          className="btn btn--ghost btn--sm note-card__delete"
          onClick={() => onDelete(note.id)}
          aria-label="Delete note"
          title="Delete note"
        >
          ✕
        </button>
      </footer>
    </article>
  );
}

export default NoteCard;
