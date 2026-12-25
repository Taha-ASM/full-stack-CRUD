function Sidebar() {
  return (
    <aside className="py-5 flex flex-col justify-between top-0 h-screen w-70 bg-[rgb(15,16,21)]">
      <div className="flex flex-col gap-5 text-white">
        <div className="border-b border-gray-800 w-full pb-5">
          <a href="/Login" className="flex items-center gap-4 px-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 120 120"
              className="bg-gradient-to-br from-[#5b21b6] to-[#2e1065] rounded-xl"
              class="w-12 h-12"
            >
              <defs>
                <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient
                  id="nw-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stop-color="#c084fc" />
                  <stop offset="100%" stop-color="#9333ea" />
                </linearGradient>
              </defs>
              <g
                fill="none"
                stroke="url(#nw-grad)"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                filter="url(#glow)"
              >
                <circle cx="60" cy="60" r="44" stroke-opacity="0.85" />
                <path d="M60 16 C85 32, 85 88, 60 104" stroke-opacity="0.55" />
                <path d="M60 16 C35 32, 35 88, 60 104" stroke-opacity="0.55" />
                <path d="M16 60 C32 35, 88 35, 104 60" stroke-opacity="0.55" />
                <path d="M16 60 C32 85, 88 85, 104 60" stroke-opacity="0.55" />

                <path d="M29 29 Q60 60 91 91" stroke-opacity="0.4" />
                <path d="M91 29 Q60 60 29 91" stroke-opacity="0.4" />

                <path
                  d="M40 82 L40 38 L80 82 L80 38"
                  stroke="#e9d5ff"
                  stroke-width="4.5"
                />

                <g fill="#d8b4fe" stroke="none">
                  <circle cx="60" cy="16" r="3" />
                  <circle cx="60" cy="104" r="3" />
                  <circle cx="16" cy="60" r="3" />
                  <circle cx="104" cy="60" r="3" />
                  <circle cx="29" cy="29" r="2.5" />
                  <circle cx="91" cy="29" r="2.5" />
                  <circle cx="29" cy="91" r="2.5" />
                  <circle cx="91" cy="91" r="2.5" />
                  <circle cx="40" cy="38" r="2.5" />
                  <circle cx="80" cy="38" r="2.5" />
                  <circle cx="40" cy="82" r="2.5" />
                  <circle cx="80" cy="82" r="2.5" />
                </g>
              </g>
            </svg>
            <h3 className="text-xl font-bold leading-none">
              NetWeavers
              <span className="block text-sm font-light text-gray-500">
                Notes Platform
              </span>
            </h3>
          </a>
        </div>
        <div className="mx-5 flex flex-col gap-1 font-bold text-[rgb(161_161_170)]">
          <a
            href="/Feed"
            className="transition-colors flex items-center gap-3 hover:bg-[#5b21b6]/20 hover:border-[#6366f1]/25 hover:text-[#a5b4fc] p-4 rounded-xl cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#374151"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="w-5 h-5 shrink-0"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
            All Notes Feed
          </a>
          <a
            href="/Notes"
            className="transition-colors flex items-center gap-3 hover:bg-[#5b21b6]/20 hover:border-[#6366f1]/25 hover:text-[#a5b4fc] p-4 rounded-xl cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#374151"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="w-5 h-5 shrink-0"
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
            className="transition-colors flex items-center gap-3 hover:bg-[#5b21b6]/20 hover:border-[#6366f1]/25 hover:text-[#a5b4fc] p-4 rounded-xl cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#374151"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="w-5 h-5 shrink-0"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            Account Settings
          </a>
        </div>
        <div className="mx-5 flex flex-col gap-2 border-t border-gray-800 font-bold text-[rgb(161_161_170)]">
          <p className="text-sm pt-3 text-gray-600">ADMINISTATION</p>
          <button className="transition-colors flex items-center gap-3 hover:bg-[#5b21b6]/20 hover:border-[#6366f1]/25 hover:text-[#a5b4fc] p-4 rounded-xl cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#374151"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="w-5 h-5 shrink-0"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <a href="#">Admin Dashboard</a>
          </button>
        </div>
      </div>
      <div className="mx-5 pt-5 border-t border-gray-800 pb-5">
        <div className="flex flex-col gap-3 bg-[#0e0e13] border border-gray-800 rounded-xl py-5">
          <div className="flex items-center gap-5 px-5">
            <div className="bg-[#5b21b6]/20 border border-[#6366f1]/25 text-white p-2 px-4 rounded-full">
              AD
            </div>
            <h6 className="font-bold flex flex-col text-white text-md">
              Admin
              <p className="bg-[#5b21b6]/20 border border-[#6366f1]/25 text-center rounded-xl font-light px-3 py-1 text-xs">
                Administrator
              </p>
            </h6>
          </div>
          <a
            href="/Login"
            className="group border transition-colors flex items-center justify-center gap-2 border-zinc-800 mx-4 rounded-xl text-[rgb(161_161_170)] py-2 cursor-pointer hover:bg-red-500 hover:border-red-500 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 shrink-0 transition-colors group-hover:text-white"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </a>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;