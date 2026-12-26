import NoteCom from "../components/NoteCom"
import Sidebar from "../components/Sidebar";

function Notes()
{
    return (
        <div className="ml-70 min-h-screen bg-[#080D1C] bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.10),transparent_45%)]">
            <Sidebar />
            <NoteCom />
        </div>
    );
}

export default Notes