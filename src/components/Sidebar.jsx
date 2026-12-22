function Sidebar() {
  const status = "member";
  const Name = "Taha";
  return (
    <aside className="flex min-h-screen w-60 shrink-0 flex-col justify-between bg-[#0F1B2D] px-4 py-7">
      <div>
        <h1 className="font-[family-name:Fraunces,Georgia,serif] text-2xl font-bold text-white px-3 pb-6">
          NetWeavers<span className="not-italic text-[#5B8DEF]">.</span>Notes
        </h1>
        <div className="flex flex-col gap-1.5">
          <button className="border-l-[#5B8DEF] bg-[#1A2A44] text-white flex min-h-11 w-full items-center rounded-md border-l-[3px] border-transparent px-3 text-left text-[15px] font-medium text-[#C9D3E3] hover:bg-[#1A2A44] hover:text-white">Team Feed</button>
          <button className="flex min-h-11 w-full items-center rounded-md border-l-[3px] border-transparent px-3 text-left text-[15px] font-medium text-[#C9D3E3] hover:bg-[#1A2A44] hover:text-white">My Notes</button>
          <button className="flex min-h-11 w-full items-center rounded-md border-l-[3px] border-transparent px-3 text-left text-[15px] font-medium text-[#C9D3E3] hover:bg-[#1A2A44] hover:text-white">Change Password</button>
        </div>
      </div>
      <div className="flex flex-col gap-[15px]">
        <div className="flex gap-[15px] border-t border-[#26385A] px-3 pt-4">
          <img className="h-10 w-10 shrink-0 rounded-full bg-[#2563EB] object-cover" alt="profile" />
          <div>
            <h2 className="font-semibold text-white">{Name}</h2>
            <p className="text-[13px] text-[#C9D3E3]">{status}</p>
          </div>
        </div>
        <button className="min-h-11 w-full rounded-lg border border-[#475A7A] text-sm font-semibold text-white hover:bg-[#1A2A44]">Log out</button>
      </div>
    </aside>
  );
}

export default Sidebar;
