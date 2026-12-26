import Sidebar from "../components/Sidebar";

function Account() {
  return (
    <div className="ml-70 min-h-screen bg-[#080D1C] bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.10),transparent_45%)]">
      <Sidebar />
      <main className="mx-50 py-10 text-white">
        <h1 className="font-bold text-xl">Account Settings</h1>

        <p className="text-[#94A3B8] leading-10">
          Manage your profile and update your password.
        </p>

        <div className="flex flex-col gap-7 bg-[#111B35] mt-5 border border-[#5A94FF]/15 rounded-xl px-10 py-7 shadow-lg shadow-blue-950/20">
          <div className="border-b border-[#5A94FF]/15 flex flex-col pb-6">
            <div className="flex items-center gap-5 px-5">
              <div className="bg-gradient-to-br from-[#2563EB] to-[#7C3AED] border border-[#8BB5FF]/30 text-white p-2 px-4 rounded-full shadow-lg shadow-blue-500/20">
                T
              </div>

              <h6 className="font-bold flex flex-col text-white text-md">
                Tinfo
                <p className="bg-[#22D3EE]/10 border border-[#22D3EE]/25 text-[#67E8F9] text-center rounded-xl font-light px-3 py-1 text-xs">
                  User
                </p>
              </h6>
            </div>
          </div>

          <div className="flex flex-col gap-8 px-5 py-2">
            <h1 className="font-bold text-xl">Change Password</h1>

            <label className="flex flex-col gap-2">
              <p className="text-sm text-[#CBD5E1]">Current Password</p>

              <input
                type="password"
                placeholder="Current Password"
                className="bg-[#080D1C] border border-[#5A94FF]/15 pl-4 pr-10 py-3 rounded-xl text-white placeholder:text-[#64748B] focus:border-[#22D3EE] focus:ring-2 focus:ring-[#22D3EE]/20 focus:outline-none transition-all"
              />
            </label>

            <label className="flex flex-col gap-2">
              <p className="text-sm text-[#CBD5E1]">New Password</p>

              <input
                type="password"
                placeholder="Minimum 6 characters"
                className="bg-[#080D1C] border border-[#5A94FF]/15 pl-4 pr-10 py-3 rounded-xl text-white placeholder:text-[#64748B] focus:border-[#22D3EE] focus:ring-2 focus:ring-[#22D3EE]/20 focus:outline-none transition-all"
              />
            </label>

            <label className="flex flex-col gap-2">
              <p className="text-sm text-[#CBD5E1]">Confirm New Password</p>

              <input
                type="password"
                placeholder="Re-enter new password"
                className="bg-[#080D1C] border border-[#5A94FF]/15 pl-4 pr-10 py-3 rounded-xl text-white placeholder:text-[#64748B] focus:border-[#22D3EE] focus:ring-2 focus:ring-[#22D3EE]/20 focus:outline-none transition-all"
              />
            </label>

            <button className="flex items-center justify-center gap-3 rounded-xl w-60 text-center px-8 py-3 cursor-pointer bg-gradient-to-r from-[#2563EB] to-[#5A94FF] hover:from-[#3478ED] hover:to-[#22D3EE] shadow-lg shadow-blue-500/20 font-bold transition-all duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 -scale-x-100 -scale-y-100"
              >
                <circle cx="7.5" cy="15.5" r="5.5" />
                <path d="m21 2-9.6 9.6" />
                <path d="m15.5 7.5 3 3L22 7l-3-3" />
              </svg>
              Update Password
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Account;
