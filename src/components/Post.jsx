function Post() {
  return (
    <div className="text-white bg-[#111B35] p-4 rounded-xl border border-[#5A94FF]/15 flex flex-col items-start gap-5 px-8 py-5">
      <div className="flex items-center justify-between gap-5 w-full">
        <div className="flex items-center gap-5">
          <div className="bg-gradient-to-br from-[#2563EB] to-[#7C3AED] border border-[#8BB5FF]/30 text-white p-3 px-5 rounded-full shadow-lg shadow-blue-500/20">
            T
          </div>

          <div>
            <h1 className="font-bold text-lg">
              {/* name account */}
              <span className="text-sm bg-gray-500/20 px-3 py-1 rounded-lg border border-gray-800 font-light">
                {/* tag user or admin */}
              </span>
            </h1>

            <p className="text-sm text-gray-500">{/* date and time */}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="text-gray-400 hover:text-gray-200 hover:bg-orange-400/100 p-2 rounded-lg transition-all cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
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

          <button className="text-gray-400 hover:text-gray-200 hover:bg-red-500/100 p-2 rounded-lg transition-all cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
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
      </div>

      <p>{/* message of the user */}</p>
    </div>
  );
}

export default Post;
