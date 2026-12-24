import Sidebar from "../components/Sidebar";

function Feed() {
  return (
    <div className="flex h-screen bg-[#0e0e13]">
      <Sidebar />
      <main className="flex-1 py-10 mx-50 text-white">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="font-bold text-3xl">All Notes Feed</h1>
            <p className="text-gray-500 text-sm">
              Shared notes from everyone in NetWeavers.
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
      </main>
    </div>
  );
}

export default Feed;
