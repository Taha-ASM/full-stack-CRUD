export function getUserName() {
  return localStorage.getItem("role") === "admin" ? "Admin" : "Tinfo";
}

export function getNotes() {
  return JSON.parse(localStorage.getItem("notes")) || [];
}

export function saveNote(text) {
  const newNote = {
    id: Date.now(),
    author: getUserName(),
    role: localStorage.getItem("role") === "admin" ? "Admin" : "User",
    date: new Date().toLocaleString(),
    text: text,
  };
  const notes = [newNote, ...getNotes()]; // newest first
  localStorage.setItem("notes", JSON.stringify(notes));
  return notes;
}

export function deleteNote(id) {
  const notes = getNotes().filter((n) => n.id !== id);
  localStorage.setItem("notes", JSON.stringify(notes));
  return notes;
}

export function updateNote(id, text) {
  const notes = getNotes().map((n) => (n.id === id ? { ...n, text } : n));
  localStorage.setItem("notes", JSON.stringify(notes));
  return notes;
}
