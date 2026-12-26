import { useState } from "react";
import NoteCom from "../components/NoteCom";
import Sidebar from "../components/Sidebar";
import Post from "../components/Post";
import { getNotes, saveNote, deleteNote, getUserName } from "../utils/notes";

function Notes() {
  const [notes, setNotes] = useState(getNotes);
  const addNote = (text) => setNotes(saveNote(text));
  const removeNote = (id) => setNotes(deleteNote(id));

  // keep only my notes
  const myNotes = notes.filter((n) => n.author === getUserName());

  return (
    <div className="ml-70 min-h-screen bg-[#080D1C] bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.10),transparent_45%)]">
      <Sidebar />
      <NoteCom onPost={addNote} />
      <div className="mx-50 flex flex-col gap-5 pb-10">
        {myNotes.map((n) => (
          <Post key={n.id} note={n} onDelete={removeNote} />
        ))}
      </div>
    </div>
  );
}

export default Notes;
