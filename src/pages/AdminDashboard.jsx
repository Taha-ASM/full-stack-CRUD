import { Navigate } from "react-router";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  if (localStorage.getItem("role") !== "admin") {
    return <Navigate to="/Feed" replace />;
  }

  return (
    <>
      <Sidebar />
      <main className="ml-70 min-h-screen bg-[#090E18] p-8 text-white">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      </main>
    </>
  );
}

export default AdminDashboard;