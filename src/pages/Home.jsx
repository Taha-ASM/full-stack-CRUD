function Home() {
  return (
    <main className="flex min-h-screen">
      <div className="flex flex-1 flex-col justify-between bg-[#0F1B2D] px-[72px] py-16 text-white">
        <h1 className="font-[family-name:Fraunces,Georgia,serif] text-2xl font-bold text-white">
          NetWeavers<span className="not-italic text-[#5B8DEF]">.</span>Notes
        </h1>
        <div>
          <h2 className="mb-5 font-[family-name:Fraunces,Georgia,serif] text-5xl font-bold leading-[1.15]">
            A shared notebook
            <br />
            for your whole team.
          </h2>
          <p className="max-w-[460px] text-lg leading-[1.6] text-[#C9D3E3]">
            Write short notes, read what everyone is working on,
            <br />
            and keep your own words in your own hands.
          </p>
        </div>
        <div className="flex gap-8 text-sm text-[#C9D3E3]">
          <a href="#Everyone reads">Everyone reads</a>
          <a href="#Authors edit">Authors edit</a>
          <a href="#Admins manage">Admins manage</a>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center bg-white p-10">
        <div className="flex w-full max-w-[360px] flex-col gap-5">
          <div>
            <h1 className="font-[family-name:Fraunces,Georgia,serif] text-5xl font-bold text-[#0F1B2D]">
              Sign in
            </h1>
            <p className="mt-1.5 text-[15px] text-[#5B6577]">
              Use the account your administrator created.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold">Username</p>
            <input
              className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#C5CCD6] bg-white px-3 text-base focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              type="text"
              placeholder="Username"
            />
          </div>
          <div>
            <p className="text-sm font-semibold">Password</p>
            <input
              className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#C5CCD6] bg-white px-3 text-base focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              type="password"
              placeholder="Password"
            />
          </div>
          <button className="min-h-12 w-full cursor-pointer rounded-lg bg-[#2563EB] text-[15px] font-semibold text-white hover:bg-[#1D4ED8]">
            Log in
          </button>
        </div>
      </div>
    </main>
  );
}

export default Home;
