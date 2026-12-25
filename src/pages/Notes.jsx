import NoteCom from "../components/NoteCom"
import Sidebar from "../components/Sidebar";

function Notes()
{
    return (
        <div className="flex h-screen bg-[#0e0e13]">
            <Sidebar />
            <NoteCom />
        </div>
    );
}

export default Notes