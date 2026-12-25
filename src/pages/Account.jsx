import Sidebar from "../components/Sidebar";

function Account() {
  return (
    <div className="flex h-screen bg-[#0e0e13]">
      <Sidebar />
      <main className="w-full mx-30 my-10 p-15 bg-">
        <h1>Account Settings</h1>
        <p>Manage your profile and update your password.</p>
        <div className="bg-[rgb(27, 28, 36)] border border-[rgb(39,39,42)] rounded-xl">
          <div>
            <h1>Change Password</h1>
            <label>
              <p>Current Password</p>
              <input type="password" />
            </label>
            <label>
              <p>New Password</p>
              <input type="password" placeholder="Minimum 6 characters" />
            </label>
            <label>
              <p>Confirm New Password</p>
              <input type="password" placeholder="Re-enter new passowrd" />
            </label>
            <button>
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
