import { useEffect, useState } from "react";
import API from "../api";
import NoteCard from "../components/NoteCard";
import { toast } from "react-toastify";

export default function Notes() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    let res = await API.get("/noteapp");
    setNotes(res.data.payload);
  };

  const deleteNote = async (id) => {
   let data= window.confirm('confirm to delete data');
   console.log(data);
   
    if(data){
    await API.delete(`/noteapp/${id}`);
    toast.success('data deleted')
    fetchNotes();
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);
  
  const updateNote=async(id)=>{
    await API.put(`/noteapp/${id}`)
  }
  return (
    <div className="page">
      <h2>All Notes</h2>
      {notes.length === 0 ? (
        <p>No notes available. Create one!</p>
      ) : (
        notes.map((note) => (
          <NoteCard key={note._id} note={note} onDelete={deleteNote} onUpdate={updateNote}/>
        ))
      )}
    </div>
  );
}
