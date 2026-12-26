import logo from "../assets/logo.svg";
import { Link } from "react-router";

function Sidebar() {
  const isAdmin = localStorage.getItem("role") === "admin";
  const name = isAdmin ? "Admin" : "Tinfo";
  return (
    <aside className="fixed left-0 top-0 z-50 py-5 flex flex-col justify-between h-screen w-70 bg-[#080D1C] border-r border-[#5A94FF]/10 overflow-y-auto">
      <div className="flex flex-col gap-5 text-white">
        <div className="border-b border-[#5A94FF]/15 w-full pb-5">
          <a href="/Login" className="flex items-center gap-4 px-5">
            <img src={logo} alt="logo" className="w-14 h-14" />
            <h3 className="text-xl font-bold leading-none">
              NetWeavers
              <span className="block text-sm font-light text-[#94A3B8]">
                Notes Platform
              </span>
            </h3>
          </a>
        </div>

        <div className="mx-5 flex flex-col gap-1 font-bold text-[#94A3B8]">
          <a
            href="/Feed"
            className="transition-all flex items-center gap-3 hover:bg-[#2563EB]/15 hover:border-[#5A94FF]/25 hover:text-[#8BB5FF] border border-transparent p-4 rounded-xl cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5A94FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 shrink-0"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
            All Notes Feed
          </a>

          <a
            href="/Notes"
            className="transition-all flex items-center gap-3 hover:bg-[#2563EB]/15 hover:border-[#5A94FF]/25 hover:text-[#8BB5FF] border border-transparent p-4 rounded-xl cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5A94FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 shrink-0"
            >
              <path d="M16 3v2" />
              <path d="M8 3v2" />
              <rect x="4" y="4" width="16" height="18" rx="2" />
              <path d="M8 10h8" />
              <path d="M8 14h8" />
              <path d="M8 18h5" />
            </svg>
            My Notes
          </a>

          <a
            href="/Account"
            className="transition-all flex items-center gap-3 hover:bg-[#2563EB]/15 hover:border-[#5A94FF]/25 hover:text-[#8BB5FF] border border-transparent p-4 rounded-xl cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5A94FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 shrink-0"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            Account Settings
          </a>
        </div>
        {isAdmin && (
          <div className="mx-5 flex flex-col gap-2 border-t border-[#5A94FF]/15 font-bold text-[#94A3B8]">
            <p className="text-sm pt-3 text-[#64748B]">ADMINISTRATION</p>
            <a
              to="/Admin"
              className="transition-all flex items-center gap-3 hover:bg-[#7C3AED]/15 hover:border-[#A78BFA]/25 hover:text-[#C4B5FD] border border-transparent p-4 rounded-xl cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A78BFA"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 shrink-0"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <a href="#">Admin Dashboard</a>
            </a>
          </div>
        )}
      </div>

      <div className="mx-5 pt-5 border-t border-[#5A94FF]/15 pb-5">
        <div className="flex flex-col gap-3 bg-[#111B35] border border-[#5A94FF]/15 rounded-xl py-5">
          <div className="flex items-center gap-5 px-5">
            <div className="bg-gradient-to-br from-[#2563EB] to-[#7C3AED] border border-[#8BB5FF]/30 text-white flex items-center justify-center w-10 h-10 text-sm rounded-full shadow-lg shadow-blue-500/20">
              {name.charAt(0)}
            </div>
            <h6 className="font-bold flex flex-col text-white text-md">
              {name}
              <p className="bg-[#22D3EE]/10 border border-[#22D3EE]/25 text-[#67E8F9] text-center rounded-xl font-light px-3 py-1 text-xs">
                {isAdmin ? "Admin" : "User"}
              </p>
            </h6>
          </div>

          <Link
            to="/Login"
            onClick={() => localStorage.removeItem("role")}
            className="group border border-[#5A94FF]/15 transition-all flex items-center justify-center gap-2 mx-4 rounded-xl text-[#94A3B8] py-2 cursor-pointer hover:bg-rose-500/15 hover:border-rose-500 hover:text-rose-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 shrink-0"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
