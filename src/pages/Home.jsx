import { useEffect, useRef, useState } from "react"

import {
  ref,
  onValue
} from "firebase/database"

import { db } from "../firebase/config"

import Navbar from "../components/Navbar.jsx"
import Hero from "../components/Hero.jsx"
import BeatCard from "../components/BeatCard.jsx"
import Player from "../components/Player.jsx"
import Footer from "../components/Footer.jsx"

function Home() {

  const [beats, setBeats] = useState([])

  const [currentBeat, setCurrentBeat] = useState(null)

  const [playing, setPlaying] = useState(false)

  const [progress, setProgress] = useState(0)

  const audioRef = useRef(null)

  // FETCH BEATS
  useEffect(() => {

    const beatsRef = ref(db, "beats")

    onValue(beatsRef, (snapshot) => {

      const data = snapshot.val()

      if (data) {

        const beatsArray = Object.keys(data).map((id) => ({
          id,
          ...data[id]
        }))

        setBeats(beatsArray)

      } else {

        setBeats([])
      }

    })

  }, [])

  // AUDIO EVENTS
  useEffect(() => {

    const audio = audioRef.current

    if (!audio) return

    const updateProgress = () => {

      const percent =
        (audio.currentTime / audio.duration) * 100

      setProgress(percent || 0)
    }

    const handleEnded = () => {

      setPlaying(false)

      setProgress(0)
    }

    audio.addEventListener(
      "timeupdate",
      updateProgress
    )

    audio.addEventListener(
      "ended",
      handleEnded
    )

    return () => {

      audio.removeEventListener(
        "timeupdate",
        updateProgress
      )

      audio.removeEventListener(
        "ended",
        handleEnded
      )
    }

  }, [currentBeat])

  // PLAY / PAUSE
  const togglePlay = () => {

    if (!audioRef.current) return

    if (playing) {

      audioRef.current.pause()

      setPlaying(false)

    } else {

      audioRef.current.play()

      setPlaying(true)
    }
  }

  // PLAY NEW BEAT
  const playBeat = (beat) => {

    if (
      currentBeat &&
      currentBeat.id === beat.id
    ) {

      togglePlay()

      return
    }

    setCurrentBeat(beat)

    setTimeout(() => {

      if (audioRef.current) {

        audioRef.current.play()

        setPlaying(true)
      }

    }, 100)
  }

  // SEEK
  const handleSeek = (e) => {

    if (!audioRef.current) return

    const rect =
      e.currentTarget.getBoundingClientRect()

    const clickX =
      e.clientX - rect.left

    const width = rect.width

    const percentage = clickX / width

    audioRef.current.currentTime =
      percentage * audioRef.current.duration
  }

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden pb-40">

      {/* GLOW */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-500 opacity-20 blur-[200px] rounded-full"></div>

      <Navbar />

      <Hero />

      {/* BEATS */}
      <section className="relative z-10 px-6 md:px-8 pb-24">

        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Latest Beats
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {beats.map((beat) => (

            <BeatCard
              key={beat.id}
              beat={beat}
              playBeat={playBeat}
              currentBeat={currentBeat}
              playing={playing}
            />

          ))}

        </div>

      </section>

      <Footer />

      {/* PLAYER */}
      <Player
        currentBeat={currentBeat}
        playing={playing}
        togglePlay={togglePlay}
        progress={progress}
        handleSeek={handleSeek}
      />

      {/* AUDIO */}
      <audio
        ref={audioRef}
        src={currentBeat?.audio}
      />

    </div>
  )
}

export default Home