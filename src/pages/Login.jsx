function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-[#09090b] bg-[radial-gradient(circle_at_center,rgba(59,7,100,0.45)_0%,transparent_65%)] text-white">
      <div className="flex flex-col justify-evenly bg-[#14101d]/90 border border-white/10 w-xl h-3/4 rounded-xl">
        <div className="flex flex-col gap-2 items-center">
          <div className="p-2 bg-gradient-to-br from-[#5b21b6] to-[#2e1065] rounded-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 120 120"
              class="w-14 h-14"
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
          </div>
          <h1 className="font-bold text-2xl text-white">NetWeavers</h1>
          <p className="text-[#a1a1aa]">User Management & Notes Platform</p>
        </div>
        <div className="flex flex-col gap-5 px-13">
          <label className="flex flex-col gap-2">
            <label className="text-xs font-medium text-zinc-300">
              Username
            </label>
            <input
              className="placeholder:text-zinc-600 rounded-xl p-3 bg-[#09090b]/80 border border-white/10 focus:border-[#3b0764] focus:ring-2 focus:ring-[#3b0764]/40 focus:outline-none"
              type="username"
              placeholder="Enter your username"
            />
          </label>
          <label className="flex flex-col gap-2">
            <label className="text-xs font-medium text-zinc-300">
              Password
            </label>
            <input
              className="placeholder:text-zinc-600 rounded-xl p-3 bg-[#09090b]/80 border border-white/10 focus:border-[#3b0764] focus:ring-2 focus:ring-[#3b0764]/40 focus:outline-none"
              type="Password"
              placeholder="Enter your password"
            />
          </label>
          <button className="flex items-center justify-center gap-2 py-4 bg-[#3b0764] hover:bg-[#4c1d95] rounded-xl cursor-pointer">
            <a href="#" className="text-md font-medium text-white">
              Sign In
            </a>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="w-4 h-4"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="flex flex-col items-center gap-4 border-t border-t-white/10 mx-14">
          <p className="pt-5 text-xs font-medium uppercase tracking-widest text-gray-300/70">
            Quick UI Preview
          </p>
          <div className="flex gap-10">
            <button className="flex items-center justify-center gap-2 text-sm px-10 py-2 rounded-xl bg-[#160b29] border border-[#a855f7]/20 text-[#e9d5ff] hover:bg-[#2e1065]/80 hover:border-[#c084fc] cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c084fc"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="w-4 h-4"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <a href="#">Enter as Admin</a>
            </button>
            <button className="flex items-center justify-center gap-2  text-sm px-10 py-2 rounded-xl bg-[#160b29] border border-[#a855f7]/20 text-[#e9d5ff] hover:bg-[#2e1065]/80 hover:border-[#c084fc] cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4ade80"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="w-4 h-4"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="16 11 18 13 22 9" />
              </svg>
              <a href="#">Enter as User</a>
            </button>
          </div>
          <p className="text-gray-500">
            Demo accounts: <span className="text-gray-300">admin</span>,{" "}
            <span className="text-gray-300">sara</span>
            <span className="text-gray-300">youssef</span>, or{" "}
            <span className="text-red-400">karim (deactivated)</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
