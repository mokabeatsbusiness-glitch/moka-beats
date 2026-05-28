function BeatCard({
  beat,
  playBeat,
  currentBeat,
  playing
}) {

  const isCurrent =
    currentBeat?.id === beat.id

  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] hover:border-purple-500 transition duration-300">

      {/* IMAGE */}
      <div className="relative group overflow-hidden">

        <img
          src={beat.image}
          alt=""
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">

          {/* PLAY BUTTON */}
          <button
            onClick={() => playBeat(beat)}
            className="group relative w-24 h-24 rounded-full flex items-center justify-center overflow-hidden backdrop-blur-xl border border-white/20 bg-white/10 hover:scale-110 transition duration-300 shadow-[0_0_40px_rgba(168,85,247,0.35)]"
          >

            {/* GLOW */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/40 to-pink-500/40 opacity-70 group-hover:opacity-100 transition"></div>

            {/* ICON */}
            <div className="relative z-10 flex items-center justify-center">

              {isCurrent && playing ? (

                <div className="flex gap-1">

                  <div className="w-1.5 h-6 bg-white rounded-full"></div>

                  <div className="w-1.5 h-6 bg-white rounded-full"></div>

                </div>

              ) : (

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                  viewBox="0 0 24 24"
                  className="w-10 h-10 ml-1"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>

              )}

            </div>

          </button>

        </div>

      </div>

      {/* CONTENT */}
      <div className="p-6">

        <h3 className="text-3xl font-bold mb-3">
          {beat.title}
        </h3>

        <div className="flex gap-3 mb-5">

          <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm text-zinc-300">
            {beat.bpm} BPM
          </span>

          <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm text-zinc-300">
            {beat.key}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-2xl font-bold">
            ${beat.price}
          </span>

          <button className="bg-purple-500 px-5 py-2 rounded-full hover:bg-purple-400 transition">
            Buy
          </button>

        </div>

      </div>

    </div>
  )
}

export default BeatCard