import FeedCom from "../components/FeedCom";
import Sidebar from "../components/Sidebar";
import Post from "../components/Post";

function Feed() {
  return (
    <div className="ml-70 min-h-screen bg-[#080D1C]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <FeedCom />
        <div className="mx-50 flex flex-col gap-5">
          <Post />
        </div>
      </div>
    </div>
  );
}

export default Feed;
