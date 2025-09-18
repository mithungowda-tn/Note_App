import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";
import './UpdateNote.css'

export default function UpdateNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState({
    username: "",
    age: "",
    note_name: "",
    note_desc: ""
  });

  useEffect(() => {
    API.get(`/noteapp/${id}`).then((res) => setNote(res.data));
  }, [id]);

  const handleChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put(`/noteapp/${id}`, note);
    navigate(`/info/${id}`); // go back to info page after update
  };

  return (
    <div className="update-page">
      <h2>Update Note</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">username :</label>
        <input
          type="text"
          name="username"
          value={note.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
        <label htmlFor="">Age :</label>
        <input
          type="number"
          name="age"
          value={note.age}
          onChange={handleChange}
          placeholder="Age"
          required
        />
        <label htmlFor="">Note_Name :</label>
        <input
          type="text"
          name="note_name"
          value={note.note_name}
          onChange={handleChange}
          placeholder="Note Name"
          required
        />
        <label htmlFor="">Note_decs</label>
        <textarea
          name="note_desc"
          value={note.note_desc}
          onChange={handleChange}
          placeholder="Note Description"
          required
        />
        <button type="submit" className="btn-save">Update</button>
      </form>
    </div>
  );
}
