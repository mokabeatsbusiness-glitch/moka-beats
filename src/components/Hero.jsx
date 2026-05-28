import { motion } from "framer-motion"

function Hero() {

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-24">

      {/* GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-purple-500/20 blur-[100px] rounded-full"
      />

      {/* TITLE */}
      <motion.h1
        initial={{
          opacity: 0,
          y: 30
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 12
        }}
        className="text-5xl sm:text-6xl md:text-[10rem] font-black tracking-widest leading-none mb-6"
      >
        PREMIUM
        <br />
        BEATS
      </motion.h1>

      {/* TEXT */}
      <motion.p
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          duration: 0.3,
          delay: 0.1
        }}
        className="text-zinc-400 text-base md:text-lg max-w-2xl mb-10 px-2"
      >
        Emotional trap, pluggnb & cinematic sounds.
      </motion.p>

      {/* BUTTON */}
      <motion.button
        whileHover={{
          scale: 1.06
        }}
        whileTap={{
          scale: 0.95
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 15
        }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 md:px-10 py-4 md:py-5 rounded-full text-lg md:text-xl font-bold shadow-xl shadow-purple-500/20"
      >
        Explore Beats
      </motion.button>

    </section>
  )
}

export default Hero