import { useEffect, useState } from "react"

import {
  ref,
  push,
  onValue,
  remove
} from "firebase/database"

import {
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "firebase/auth"

import {
  db,
  auth,
  provider
} from "../firebase/config"

function Admin() {

  const [user, setUser] = useState(null)

  const [beats, setBeats] = useState([])

  const [title, setTitle] = useState("")
  const [bpm, setBpm] = useState("")
  const [keyNote, setKeyNote] = useState("")
  const [price, setPrice] = useState("")

  const [image, setImage] = useState(null)

  const [audio, setAudio] = useState(null)

  // LOGIN
  const login = async () => {

    try {

      await signInWithPopup(auth, provider)

    } catch (error) {

      console.log(error)
    }
  }

  // LOGOUT
  const logout = async () => {

    await signOut(auth)
  }

  // AUTH
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {

      setUser(currentUser)
    })

    return () => unsubscribe()

  }, [])

  // READ BEATS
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

  // UPLOAD BEAT
  const uploadBeat = async () => {

    if (
      !title ||
      !bpm ||
      !keyNote ||
      !price ||
      !image ||
      !audio
    ) {
      alert("Complete all fields")
      return
    }

    try {

      // IMAGE UPLOAD
      const imageForm = new FormData()

      imageForm.append("file", image)

      imageForm.append(
        "upload_preset",
        "moka_unsigned"
      )

      const imageResponse = await fetch(
        "https://api.cloudinary.com/v1_1/DMFRIZWGM/image/upload",
        {
          method: "POST",
          body: imageForm
        }
      )

      const imageData = await imageResponse.json()

      // AUDIO UPLOAD
      const audioForm = new FormData()

      audioForm.append("file", audio)

      audioForm.append(
        "upload_preset",
        "moka_unsigned"
      )

      const audioResponse = await fetch(
        "https://api.cloudinary.com/v1_1/DMFRIZWGM/video/upload",
        {
          method: "POST",
          body: audioForm
        }
      )

      const audioData = await audioResponse.json()

      // SAVE TO FIREBASE
      const beatsRef = ref(db, "beats")

      await push(beatsRef, {
        title,
        bpm,
        key: keyNote,
        price,
        image: imageData.secure_url,
        audio: audioData.secure_url,
        createdAt: Date.now()
      })

      // RESET
      setTitle("")
      setBpm("")
      setKeyNote("")
      setPrice("")
      setImage(null)
      setAudio(null)

      alert("Beat uploaded successfully 😮‍💨🔥")

    } catch (error) {

      console.log(error)

      alert("Upload failed")
    }
  }

  // DELETE
  const deleteBeat = async (id) => {

    const beatRef = ref(db, `beats/${id}`)

    await remove(beatRef)
  }

  // PROTECTED ADMIN
  if (
    !user ||
    user.email !== "mokabeats.business@gmail.com"
  ) {

    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">

        <div className="bg-zinc-900 p-10 rounded-3xl text-center max-w-md border border-white/10">

          <h1 className="text-4xl font-bold mb-6">
            MOKA ADMIN 🔥
          </h1>

          {!user ? (

            <button
              onClick={login}
              className="bg-purple-500 hover:bg-purple-400 transition px-6 py-3 rounded-xl"
            >
              Login with Google
            </button>

          ) : (

            <div>

              <p className="text-red-400 mb-6">
                Access denied.
              </p>

              <button
                onClick={logout}
                className="bg-red-500 px-6 py-3 rounded-xl"
              >
                Logout
              </button>

            </div>

          )}

        </div>

      </div>
    )
  }

  return (
    <div className="bg-black text-white min-h-screen p-6 md:p-10">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">

        <div>

          <h1 className="text-5xl font-black tracking-widest">
            MOKA ADMIN
          </h1>

          <p className="text-zinc-400 mt-2">
            Upload and manage beats.
          </p>

        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-400 transition px-5 py-3 rounded-xl"
        >
          Logout
        </button>

      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">

        {/* TOTAL BEATS */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-zinc-400 mb-3">
            Total Beats
          </p>

          <h2 className="text-5xl font-black">
            {beats.length}
          </h2>

        </div>

        {/* TOTAL UPLOADS TODAY */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-zinc-400 mb-3">
            Uploaded Today
          </p>

          <h2 className="text-5xl font-black">

            {
              beats.filter((beat) => {

                if (!beat.createdAt) return false

                const today =
                  new Date().toDateString()

                return (
                  new Date(
                    beat.createdAt
                  ).toDateString() === today
                )

              }).length
            }

          </h2>

        </div>

        {/* STATUS */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-zinc-400 mb-3">
            Status
          </p>

          <div className="flex items-center gap-3 mt-4">

            <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></div>

            <span className="text-2xl font-bold">
              Online
            </span>

          </div>

        </div>

      </div>

      {/* FORM */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl mb-12 max-w-2xl">

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Beat title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-4 rounded-2xl bg-zinc-900 border border-white/10 outline-none"
          />

          <input
            type="text"
            placeholder="BPM"
            value={bpm}
            onChange={(e) => setBpm(e.target.value)}
            className="p-4 rounded-2xl bg-zinc-900 border border-white/10 outline-none"
          />

          <input
            type="text"
            placeholder="Key"
            value={keyNote}
            onChange={(e) => setKeyNote(e.target.value)}
            className="p-4 rounded-2xl bg-zinc-900 border border-white/10 outline-none"
          />

          <input
            type="text"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="p-4 rounded-2xl bg-zinc-900 border border-white/10 outline-none"
          />

        </div>

        {/* IMAGE */}
        <div className="mt-6">

          <label className="block text-zinc-400 mb-3">
            Cover Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full p-4 rounded-2xl bg-zinc-900 border border-white/10"
          />

        </div>

        {/* AUDIO */}
        <div className="mt-6">

          <label className="block text-zinc-400 mb-3">
            Audio Preview
          </label>

          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setAudio(e.target.files[0])}
            className="w-full p-4 rounded-2xl bg-zinc-900 border border-white/10"
          />

        </div>

        {/* BUTTON */}
        <button
          onClick={uploadBeat}
          className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
        >
          Upload Beat
        </button>

      </div>

      {/* BEATS */}
      <div className="grid md:grid-cols-3 gap-8">

        {beats.map((beat) => (

          <div
            key={beat.id}
            className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden"
          >

            <img
              src={beat.image}
              alt=""
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h2 className="text-3xl font-bold mb-3">
                {beat.title}
              </h2>

              <div className="flex gap-3 mb-4">

                <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm">
                  {beat.bpm} BPM
                </span>

                <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm">
                  {beat.key}
                </span>

              </div>

              <p className="text-2xl font-bold mb-5">
                ${beat.price}
              </p>

              <audio
                controls
                src={beat.audio}
                className="w-full mb-5"
              />

              <button
                onClick={() => deleteBeat(beat.id)}
                className="w-full bg-red-500 hover:bg-red-400 transition py-3 rounded-2xl font-bold"
              >
                Delete Beat
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Admin