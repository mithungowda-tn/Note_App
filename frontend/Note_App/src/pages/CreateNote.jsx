import { useState } from "react";
import API from "../api";
import "./CreateNote.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function CreateNote() {
  const [note, setNote] = useState({
    username: "",
    age: "",
    note_name: "",
    note_desc: "",
  });

  const handleChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  let navigate=useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/noteapp", note);
    toast.success('data insert successfully')
    navigate('/notes')
    setNote({ username: "", age: "", note_name: "", note_desc: "" });
  };

  return (
    <div className="createnote">
      <h2>Create New Note</h2>
      <form onSubmit={handleSubmit} className="note-form">
        <label htmlFor="">Username:</label>
        <input type="text" name="username" value={note.username} placeholder="Your Name" onChange={handleChange} required />
        <label htmlFor="">Age :</label>
        <input type="number" name="age" value={note.age} placeholder="Your Age" onChange={handleChange} required />
        <label htmlFor="">Note Name :</label>
        <input type="text" name="note_name" value={note.note_name} placeholder="Note Title" onChange={handleChange} required />
        <label htmlFor="">Note_Desc :</label>
        <textarea name="note_desc" value={note.note_desc} placeholder="Note Description" onChange={handleChange} required />
        <button type="submit" className="btn-submit">Create Note</button>
      </form>
    </div>
  );
}
