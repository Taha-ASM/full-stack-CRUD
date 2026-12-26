import { useState } from "react";

function FeedCom({ onPost }) {
  const [note, setNote] = useState("");
  const maxLength = 1000;
  function handlePost() {
    if (!note.trim()) return;
    onPost(note.trim());
    setNote("");
  }
  return (
    <main className="py-10 mx-50 text-white">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-bold text-3xl">All Notes Feed</h1>
          <p className="text-[#94A3B8] text-sm">
            Shared notes from everyone in NetWeavers.
          </p>
        </div>

        <label className="flex items-center gap-3 rounded-xl border border-[#5A94FF]/20 bg-[#111B35] px-4 py-2 text-[#94A3B8] focus-within:border-[#5A94FF] focus-within:ring-2 focus-within:ring-[#5A94FF]/20 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5A94FF"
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
            className="w-full bg-transparent text-white placeholder:text-[#64748B] focus:outline-none"
          />
        </label>
      </div>

      <div className="flex items-start gap-7 mt-8 p-8 rounded-xl bg-[#111B35] border border-[#5A94FF]/15 shadow-lg shadow-blue-950/20">
        <div className="bg-gradient-to-br from-[#2563EB] to-[#7C3AED] border border-[#8BB5FF]/30 text-white p-3 px-5 rounded-full shadow-lg shadow-blue-500/20">
          T
        </div>

        <label className="flex flex-col flex-1 gap-3">
          <textarea
            rows={3}
            maxLength={maxLength}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Share a note with everyone..."
            className="rounded-xl border px-4 pt-3 pb-6 text-white border-[#5A94FF]/20 bg-[#080D1C] placeholder:text-[#64748B] focus:border-[#22D3EE] focus:ring-2 focus:ring-[#22D3EE]/20 focus:outline-none transition-all"
          />

          <div className="flex items-center justify-between">
            <p
              className={
                note.length >= maxLength ? "text-red-400" : "text-[#94A3B8]"
              }
            >
              {note.length} / {maxLength} characters
            </p>

            <button
              type="button"
              onClick={handlePost}
              className="flex items-center gap-3 bg-gradient-to-r from-[#2563EB] to-[#5A94FF] hover:from-[#3478ED] hover:to-[#22D3EE] shadow-lg shadow-blue-500/20 px-4 py-2 rounded-xl cursor-pointer transition-all duration-300"
            >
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
              Post Note
            </button>
          </div>
        </label>
      </div>
    </main>
  );
}

export default FeedCom;
