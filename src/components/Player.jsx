function Player({
  currentBeat,
  playing,
  togglePlay,
  progress,
  handleSeek
}) {

  if (!currentBeat) return null

  return (
    <div className="fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-xl border-t border-white/10 z-50 px-6 py-4">

      <div className="max-w-7xl mx-auto flex items-center gap-6">

        {/* IMAGE */}
        <img
          src={currentBeat.image}
          alt=""
          className="w-16 h-16 object-cover rounded-xl"
        />

        {/* INFO */}
        <div className="flex-1">

          <h3 className="font-bold text-lg">
            {currentBeat.title}
          </h3>

          <p className="text-zinc-400 text-sm">
            {currentBeat.bpm} BPM • {currentBeat.key}
          </p>

          {/* SEEK */}
          <div
            onClick={handleSeek}
            className="w-full h-2 bg-zinc-800 rounded-full mt-3 overflow-hidden cursor-pointer"
          >

            <div
              style={{
                width: `${progress}%`
              }}
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
            />

          </div>

        </div>

        {/* PLAY */}
        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center hover:scale-105 transition"
        >

          {playing ? (

            <div className="flex gap-1">

              <div className="w-1.5 h-5 bg-white rounded-full"></div>

              <div className="w-1.5 h-5 bg-white rounded-full"></div>

            </div>

          ) : (

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
              viewBox="0 0 24 24"
              className="w-7 h-7 ml-1"
            >
              <path d="M8 5v14l11-7z" />
            </svg>

          )}

        </button>

      </div>

    </div>
  )
}

export default Player