import logo from "../assets/logo.svg";
import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();

  function enterAs(role) {
    localStorage.setItem("role", role);
    navigate("/Feed");
  }
  return (
    <div className="flex items-center justify-center h-screen bg-[#090E18] bg-[radial-gradient(circle_at_center,rgba(90,148,255,0.15)_0%,transparent_65%)] text-white">
      <div className="flex flex-col justify-evenly bg-[#111B2B]/90 border border-white/10 w-xl h-3/4 rounded-xl">
        <div className="flex flex-col gap-2 items-center">
          <div className="p-2 bg-gradient-to-br from-[#1E3A68] to-[#111B2B] border border-[#5A94FF]/20 rounded-xl">
            <img src={logo} alt="logo" className="w-14 h-14" />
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
              className="placeholder:text-slate-500 rounded-xl p-3 bg-[#080D1C]/80 border border-blue-400/15 focus:border-[#22D3EE] focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
              type="username"
              placeholder="Enter your username"
            />
          </label>
          <label className="flex flex-col gap-2">
            <label className="text-xs font-medium text-zinc-300">
              Password
            </label>
            <input
              className="placeholder:text-slate-500 rounded-xl p-3 bg-[#080D1C]/80 border border-blue-400/15 focus:border-[#22D3EE] focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
              type="Password"
              placeholder="Enter your password"
            />
          </label>
          <button className="flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#2563EB] via-[#5A94FF] to-[#22D3EE] hover:brightness-110 shadow-lg shadow-blue-500/25 rounded-xl cursor-pointer transition-all duration-300">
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
            <button
              type="button"
              onClick={() => enterAs("admin")}
              className="flex items-center justify-center gap-2 text-sm px-10 py-2 rounded-xl bg-gradient-to-r from-[#172554] to-[#312E81] border border-[#5A94FF]/30 text-[#BFDBFE] hover:from-[#1D4ED8] hover:to-[#4338CA] hover:border-[#8BB5FF] transition-all duration-300 cursor-pointer"
            >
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
              Enter as Admin
            </button>
            <button
              type="button"
              onClick={() => enterAs("User")}
              className="flex items-center justify-center gap-2 text-sm px-10 py-2 rounded-xl bg-gradient-to-r from-[#164E63] to-[#134E4A] border border-[#22D3EE]/30 text-[#A5F3FC] hover:from-[#0E7490] hover:to-[#0F766E] hover:border-[#67E8F9] transition-all duration-300 cursor-pointer"
            >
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
              Enter as User
            </button>
          </div>
          <p className="text-gray-500">
            Demo accounts: <span className="text-gray-300">admin</span>,{" "}
            <span className="text-gray-300">taha, </span>
            <span className="text-red-400">karim (deactivated)</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
