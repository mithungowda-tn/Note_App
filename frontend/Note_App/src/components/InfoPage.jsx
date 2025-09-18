import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./InfoPage.css";
import API from "../api";
import { toast } from "react-toastify";

export default function InfoPage() {
  const { id } = useParams();
  const [note, setNote] = useState(null);   // ✅ should be null not ""
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/noteapp/${id}`)
      .then((res) => {
        // 👇 adjust depending on your backend response structure
        if (res.data.payload) {
          setNote(res.data.payload); // case: { payload: {...} }
        } else {
          setNote(res.data); // case: { ... }
        }
      })
      .catch((err) => console.error("Error fetching note:", err));
  }, [id]);

  const handleDelete = async () => {
    let confirmDelete = window.confirm("Delete permanently?");
    if (confirmDelete) {
      await API.delete(`/noteapp/${id}`);
      toast.success('data deleted successfully')
      navigate("/notes");
    }
  };

  if (!note) return <p>Loading...</p>; // ✅ avoids rendering undefined

  return (
    <div className="info-page">
      <h2>Note Details</h2>
      <p>
        <strong>Username:</strong> {note.username}
      </p>
      <p>
        <strong>Age:</strong> {note.age}
      </p>
      <p>
        <strong>Note Name:</strong> {note.note_name}
      </p>
      <p>
        <strong>Note Description:</strong> {note.note_desc}
      </p>

      <div className="note-actions">
        <Link to={`/update/${note._id}`} className="btn-edit">
          Edit
        </Link>
        <button onClick={handleDelete} className="btn-delete">
          Delete
        </button>
        <Link to="/notes" className="btn-back">
          Back
        </Link>
      </div>
    </div>
  );
}
