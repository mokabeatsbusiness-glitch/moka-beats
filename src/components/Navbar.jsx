import { useState } from "react"

function Navbar() {

  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        {/* LOGO */}
        <h1 className="text-2xl md:text-3xl font-black tracking-widest">
          MOKA
        </h1>

        {/* DESKTOP */}
        <div className="hidden md:flex gap-8 text-zinc-300 text-lg">

          <button className="hover:text-purple-400 transition">
            Beats
          </button>

          <button className="hover:text-purple-400 transition">
            Contact
          </button>

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >

          <div className="w-6 h-0.5 bg-white"></div>
          <div className="w-6 h-0.5 bg-white"></div>
          <div className="w-6 h-0.5 bg-white"></div>

        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (

        <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl px-6 py-6 flex flex-col gap-5 text-zinc-300">

          <button className="text-left hover:text-purple-400 transition">
            Beats
          </button>

          <button className="text-left hover:text-purple-400 transition">
            Contact
          </button>

        </div>

      )}

    </nav>
  )
}

export default Navbar