import { useState } from "react";
import { getUserName, updateNote } from "../utils/notes";

function Post({ note, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [savedText, setSavedText] = useState(note.text);
  const [text, setText] = useState(note.text);
  const canChange =
    localStorage.getItem("role") === "admin" || note.author === getUserName();

  function startEdit() {
    setText(savedText);
    setIsEditing(true);
  }

  function handleSave() {
    if (!text.trim()) return;
    updateNote(note.id, text.trim());
    setSavedText(text.trim());
    setIsEditing(false);
  }

  return (
    <div className="text-white bg-[#111B35] rounded-xl border border-[#5A94FF]/15 flex flex-col items-start gap-5 px-8 py-5">
      <div className="flex items-center justify-between gap-5 w-full">
        <div className="flex items-center gap-5">
          <div className="bg-gradient-to-br from-[#2563EB] to-[#7C3AED] border border-[#8BB5FF]/30 text-white p-3 px-5 rounded-full">
            {note.author.charAt(0)}
          </div>
          <div>
            <h1 className="font-bold text-lg">
              {note.author}{" "}
              <span className="text-sm bg-gray-500/20 px-3 py-1 rounded-lg border border-gray-800 font-light">
                {note.role}
              </span>
            </h1>
            <p className="text-sm text-gray-500">{note.date}</p>
          </div>
        </div>

        {canChange && (
          <div className="flex items-center gap-2">
            <button
              onClick={startEdit}
              className="text-gray-400 hover:text-white hover:bg-orange-400 p-2 rounded-lg cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(note.id)}
              className="text-gray-400 hover:text-white hover:bg-red-500 p-2 rounded-lg cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v5" />
                <path d="M14 11v5" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="w-full flex flex-col gap-3">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000}
            rows={3}
            className="w-full rounded-xl border border-[#5A94FF]/20 bg-[#080D1C] p-3"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-[#2563EB] px-4 py-2 rounded-lg cursor-pointer"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="border border-gray-600 px-4 py-2 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="whitespace-pre-wrap break-words">{savedText}</p>
      )}
    </div>
  );
}

export default Post;
