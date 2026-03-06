import NoteCard from '../NoteCard/NoteCard.jsx';
import './NoteList.css';

/**
 * Renders a list of note cards.
 *
 * @param {{ notes: Array<{id: string, text: string, createdAt: string}>, onDelete: (id: string) => void }} props
 */
function NoteList({ notes, onDelete }) {
  if (notes.length === 0) return null;

  return (
    <ul className="note-list" aria-label="Notes">
      {notes.map((note) => (
        <li key={note.id} className="note-list__item">
          <NoteCard note={note} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
