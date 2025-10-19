function App() {
  return (
    <div className="">
      <main className="w-full h-screen flex justify-center items-center bg-zinc-950">
        <section className="w-full h-full flex flex-col items-center justify-between">
          <div className="h-[40%] inputs flex justify-center gap-10 items-center ">
            <input
              name="repoUrl"
              id="repoUrl"
              type="text"
              placeholder="Enter repository URL..."
              className="h-10 w-80 rounded-2xl outline-1 outline-amber-50 px-4 text-white placeholder-zinc-400 bg-zinc-950"
            />
            <button className=" h-10 px-5 py-2 rounded-2xl outline-1 outline-amber-50 text-white">
              Get Repository
            </button>
          </div>
          <div className="display h-[60%] ">
            {/* Future repo content */}
            <h1>Content</h1>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
