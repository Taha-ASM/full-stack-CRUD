import Sidebar from "../components/Sidebar";

function Account() {
  return (
    <div className="flex h-screen bg-[#0e0e13]">
      <Sidebar />
      <main className="flex-1 min-w-0 overflow-y-auto bg-[#0e0e13] text-white mx-30 mt-10 max-w-3xl">
        <h1 className="font-bold text-xl">Account Settings</h1>
        <p className="text-gray-500 leading-10">
          Manage your profile and update your password.
        </p>
        <div className="flex flex-col gap-7 bg-[rgb(15,16,21)] mt-5 border border-[rgb(39,39,42)] rounded-xl px-10 py-7">
          <div className="border-b border-gray-800 flex flex-col pb-6">
            <div className="flex items-center gap-5 px-5">
              <div className="bg-[#5b21b6]/20 border border-[#6366f1]/25 text-white p-2 px-4 rounded-full">
                T
              </div>
              <h6 className="font-bold flex flex-col text-white text-md">
                User
                <p className="bg-[#5f5f5f]/20 border border-[#1b1b1b]/25 text-center rounded-xl font-light px-3 py-1 text-xs">
                  User
                </p>
              </h6>
            </div>
          </div>
          <div className="flex flex-col gap-8 px-5 py-2">
            <h1 className="font-bold text-xl">Change Password</h1>
            <label className="flex flex-col gap-2">
              <p className="text-sm">Current Password</p>
              <input
                type="password"
                placeholder="Current Password"
                className="bg-[#0e0e13] pl-4 pr-10 py-2 rounded-xl focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2">
              <p className="text-sm">New Password</p>
              <input
                type="password"
                placeholder="Minimum 6 characters"
                className="bg-[#0e0e13] pl-4 pr-10 py-2 rounded-xl focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2">
              <p className="text-sm">Confirm New Password</p>
              <input
                type="password"
                placeholder="Re-enter new passowrd"
                className="bg-[#0e0e13] pl-4 pr-10 py-2 rounded-xl focus:outline-none"
              />
            </label>
            <button className="flex items-center gap-3 rounded-xl w-60 text-center px-8 py-3 cursor-pointer bg-[rgb(79,70,229)] font-bold">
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
