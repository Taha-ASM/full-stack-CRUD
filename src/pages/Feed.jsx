import FeedCom from "../components/FeedCom";
import Sidebar from "../components/Sidebar";

function Feed() {
  return (
    <div className="flex h-screen bg-[#0e0e13]">
      <Sidebar />
      <FeedCom />
    </div>
  );
}

export default Feed;