import { Link } from "react-router-dom";
import "./NoteCard.css";

export default function NoteCard({ note }) {
  return (
    <div className="note-card">
      <p>
        <strong>Username: {note.username}</strong> <br /><br />
        <strong>Age: {note.age}</strong>
      </p>

      {/* Navigate only to Info Page */}
      <Link to={`/info/${note._id}`} className="btn-info">
        Info
      </Link>
    </div>
  );
}
