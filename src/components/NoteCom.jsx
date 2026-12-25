import { useState } from "react";

function NoteCom() {
  const [note, setNote] = useState("");
  const maxLength = 1000;
  return (
    <main className="flex-1 py-10 mx-50 text-white">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-bold text-3xl">My Notes</h1>
          <p className="text-gray-500 text-sm">
            Notes created by you. Only you or an administrator can edit or
            delete them.
          </p>
        </div>
        <label className="flex items-center gap-3 rounded-xl border border-gray-700 bg-[#0e0e13] px-4 py-2 text-[rgb(161,161,170)] focus-within:border-[#6366f1]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#374151"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 shrink-0 cursor-pointer"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Search notes or authors..."
            className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none"
          />
        </label>
      </div>
      <div className="flex items-start gap-7 mt-8 p-8 rounded-xl bg-[rgb(15,16,21)]">
        <div className="bg-[#5b21b6]/20 border border-[#6366f1]/25 text-white p-3 px-5 rounded-full">
          T
        </div>
        <label className="flex flex-col flex-1 gap-3">
          <textarea
            rows={3}
            maxLength={maxLength}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Share a note with everyone..."
            className="rounded-xl border px-4 pt-3 pb-6 text-white border-gray-800 bg-[#09090e] focus:outline-none"
          />
          <div className="flex items-center justify-between">
            <p
              className={
                note.length >= maxLength ? "text-red-400" : "text-gray-400"
              }
            >
              {note.length} / {maxLength} characters
            </p>
            <button className="flex items-center gap-3 bg-[rgb(79,70,229)] px-4 py-2 rounded-xl cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              <a href="">Post Note</a>
            </button>
          </div>
        </label>
      </div>
    </main>
  );
}

export default NoteCom;
