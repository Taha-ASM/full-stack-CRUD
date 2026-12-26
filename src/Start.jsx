import Login from "./pages/Login";
import Feed from "./pages/Feed";
import Notes from "./pages/Notes";
import Account from "./pages/Account";
import AdminDashboard from "./pages/AdminDashboard";
import { Routes, Route } from "react-router";

function Start() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Feed" element={<Feed />} />
      <Route path="/Notes" element={<Notes />} />
      <Route path="/Account" element={<Account />} />
      <Route path="/Admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default Start;