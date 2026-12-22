import Sidebar from "../components/Sidebar";

function Feed() {
  return (
    <div className="flex min-h-screen bg-sky-700">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col gap-6 bg-[#F4F6F9] px-12 py-9">
        <div>
          <h1 className="font-[family-name:Fraunces,Georgia,serif] text-[32px] font-bold text-[#0F1B2D]">
            Team Feed
          </h1>
          <p className="mt-1.5 text-[15px] text-[#5B6577]">
            Everyone can read. You can edit and delete only your own notes.
          </p>
        </div>

        <div className="flex gap-4 rounded-[10px] border border-[#DDE2E8] bg-white p-5 shadow-sm">
          <img
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1B2D] text-[15px]"
            alt="img not found"
          />
          <div className="flex flex-1 flex-col gap-3">
            <label className="font-semibold">Write a note</label>
            <input
              id="note"
              placeholder="what do you think today?"
              className="h-20 w-full rounded-lg border border-[#C5CCD6] px-3"
            />
            <div className="flex items-center gap-4 justify-end">
              <button className="min-h-11 cursor-pointer rounded-lg bg-[#2563EB] px-4 text-[15px] font-semibold text-white hover:bg-[#1D4ED8]">
                Post note
              </button>
            </div>
          </div>
        </div>

        <p className="text-xs font-semibold tracking-[0.08em] text-[#5B6577]">
          TODAY
        </p>
        <div className="-mt-2 ml-1.5 flex flex-col gap-4 border-l-2 border-[#DDE2E8] pl-7">
          <div className="relative flex flex-col gap-3 rounded-[10px] border border-[#DDE2E8] bg-white p-5 shadow-sm before:absolute before:-left-[37px] before:top-7 before:h-3 before:w-3 before:rounded-full before:border-[3px] before:border-[#F4F6F9] before:bg-[#2563EB] before:content-['']">
            <div className="flex items-center gap-3">
              <img
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1B2D] text-[15px]"
                alt="img not found"
              />
              <div>
                <p className="font-semibold">amina</p>
                <p className="text-[13px] text-[#5B6577]">10:42</p>
              </div>
            </div>
            <p className="text-base leading-[1.6]">
              Finished the login endpoint today. Password hashing finally makes
              sense.
            </p>
            <div className="flex gap-2">
              <button className="min-h-11 cursor-pointer rounded-lg border border-[#C5CCD6] bg-white px-4 text-sm font-semibold hover:bg-[#F4F6F9]">
                Edit
              </button>
              <button className="min-h-11 cursor-pointer rounded-lg border border-[#C5CCD6] bg-white px-4 text-sm font-semibold text-[#B42318] hover:bg-[#F4F6F9]">
                Delete
              </button>
            </div>
          </div>

          <div className="relative flex flex-col gap-3 rounded-[10px] border border-[#DDE2E8] bg-white p-5 shadow-sm before:absolute before:-left-[37px] before:top-7 before:h-3 before:w-3 before:rounded-full before:border-[3px] before:border-[#F4F6F9] before:bg-[#2563EB] before:content-['']">
            <div className="flex items-center gap-3">
              <img
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1B2D] text-[15px]"
                alt="img not found"
              />
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  yassine{" "}
                  <span className="rounded border border-[#0F1B2D] px-1.5 py-px text-xs font-semibold text-[#0F1B2D]">
                    Admin
                  </span>
                </p>
                <p className="text-[13px] text-[#5B6577]">09:15</p>
              </div>
            </div>
            <p className="text-base leading-[1.6]">
              Reminder: keep your repository runnable until your peer review is
              complete.
            </p>
          </div>
        </div>

        <p className="text-xs font-semibold tracking-[0.08em] text-[#5B6577]">
          YESTERDAY
        </p>
        <div className="-mt-2 ml-1.5 flex flex-col gap-4 border-l-2 border-[#DDE2E8] pl-7">
          <div className="relative flex flex-col gap-3 rounded-[10px] border border-[#DDE2E8] bg-white p-5 shadow-sm before:absolute before:-left-[37px] before:top-7 before:h-3 before:w-3 before:rounded-full before:border-[3px] before:border-[#F4F6F9] before:bg-[#2563EB] before:content-['']">
            <div className="flex items-center gap-3">
              <img
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1B2D] text-[15px]"
                alt="img not found"
              />
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  yassine{" "}
                  <span className="rounded border border-[#0F1B2D] px-1.5 py-px text-xs font-semibold text-[#0F1B2D]">
                    Admin
                  </span>
                </p>
                <p className="text-[13px] text-[#5B6577]">09:15</p>
              </div>
            </div>
            <p className="text-base leading-[1.6]">
              Reminder: keep your repository runnable until your peer review is
              complete.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Feed;
