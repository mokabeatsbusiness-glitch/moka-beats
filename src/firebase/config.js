import { initializeApp } from "firebase/app"

import { getDatabase } from "firebase/database"

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDgACXxk0ng4l6RPyr7lpU50KBN40EKKj4",
  authDomain: "moka-beatstore.firebaseapp.com",
  databaseURL: "https://moka-beatstore-default-rtdb.firebaseio.com",
  projectId: "moka-beatstore",
  storageBucket: "moka-beatstore.firebasestorage.app",
  messagingSenderId: "365245654643",
  appId: "1:365245654643:web:22d8901f6ee7cd51e92c06"
}

const app = initializeApp(firebaseConfig)

export const db = getDatabase(app)

export const auth = getAuth(app)

export const provider = new GoogleAuthProvider()