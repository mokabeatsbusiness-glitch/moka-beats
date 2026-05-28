function Footer() {

  return (
    <footer className="relative border-t border-white/10 mt-32 overflow-hidden">

      {/* GLOW */}
      <div className="absolute bottom-[-200px] left-[-100px] w-[400px] h-[400px] bg-purple-500/10 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-100px] w-[400px] h-[400px] bg-pink-500/10 blur-[150px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-20">

        <div className="grid md:grid-cols-4 gap-14">

          {/* BRAND */}
          <div>

            <h2 className="text-6xl font-black tracking-[10px] mb-3">
              MOKA
            </h2>

            <p className="text-purple-400 tracking-[4px] text-sm mb-8">
              PREMIUM BEATS
            </p>

            <p className="text-zinc-400 leading-relaxed text-lg">
              High quality trap, pluggnb &
              cinematic beats crafted for
              visionary artists.
            </p>

            {/* BUTTON */}
            <button className="mt-8 border border-white/10 bg-white/5 hover:bg-white/10 transition px-6 py-4 rounded-2xl flex items-center gap-3 tracking-[3px] text-sm">

              <div className="w-2 h-2 rounded-full bg-purple-500"></div>

              ALWAYS CREATING

            </button>

          </div>

          {/* NAVIGATION */}
          <div>

            <h3 className="text-purple-400 tracking-[4px] text-sm mb-8">
              NAVIGATION
            </h3>

            <div className="flex flex-col gap-6">

              <button className="flex items-center justify-between text-xl hover:text-purple-400 transition border-b border-white/10 pb-4">

                Beats

                <span>→</span>

              </button>

              <button className="flex items-center justify-between text-xl hover:text-purple-400 transition border-b border-white/10 pb-4">

                Contact

                <span>→</span>

              </button>

              <button className="flex items-center justify-between text-xl hover:text-purple-400 transition border-b border-white/10 pb-4">

                About

                <span>→</span>

              </button>

            </div>

          </div>

          {/* INFO */}
          <div>

            <h3 className="text-purple-400 tracking-[4px] text-sm mb-8">
              INFO
            </h3>

            <div className="flex flex-col gap-6">

              <button className="text-left text-xl hover:text-purple-400 transition border-b border-white/10 pb-4">
                Licensing
              </button>

              <button className="text-left text-xl hover:text-purple-400 transition border-b border-white/10 pb-4">
                Terms of Use
              </button>

              <button className="text-left text-xl hover:text-purple-400 transition border-b border-white/10 pb-4">
                Privacy Policy
              </button>

              <button className="text-left text-xl hover:text-purple-400 transition border-b border-white/10 pb-4">
                Refund Policy
              </button>

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-purple-400 tracking-[4px] text-sm mb-8">
              CONTACT
            </h3>

            <div className="flex flex-col gap-6">

              <a
                href="https://instagram.com"
                target="_blank"
                className="flex items-center gap-5 text-xl hover:text-purple-400 transition"
              >

                <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">

                  📷

                </div>

                Instagram

              </a>

              <a
                href="https://discord.com"
                target="_blank"
                className="flex items-center gap-5 text-xl hover:text-purple-400 transition"
              >

                <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">

                  🎧

                </div>

                Discord

              </a>

              <a
                href="mailto:contact@mokabeats.com"
                className="flex items-center gap-5 text-xl hover:text-purple-400 transition"
              >

                <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">

                  ✉️

                </div>

                Email

              </a>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-20 pt-10 flex flex-col md:flex-row items-center justify-between gap-8">

          <p className="text-zinc-500 text-lg">
            © 2026 Moka Beats. All rights reserved.
          </p>

          {/* VISUALIZER */}
          <div className="flex items-end gap-2 h-10">

            <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse"></div>
            <div className="w-1 h-6 bg-pink-500 rounded-full animate-pulse"></div>
            <div className="w-1 h-10 bg-purple-500 rounded-full animate-pulse"></div>
            <div className="w-1 h-5 bg-pink-500 rounded-full animate-pulse"></div>
            <div className="w-1 h-8 bg-purple-500 rounded-full animate-pulse"></div>
            <div className="w-1 h-4 bg-pink-500 rounded-full animate-pulse"></div>

          </div>

          <p className="text-zinc-500 text-lg flex items-center gap-3">

            Built with passion for sound.

            <span className="text-purple-500 text-2xl">
              ♡
            </span>

          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer