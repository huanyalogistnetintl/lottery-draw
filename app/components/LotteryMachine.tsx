'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

interface Props {
  names: string[]
}

export default function LotteryMachine({ names }: Props) {
  const [display, setDisplay] = useState<string>("READY?")
  const [isSpinning, setIsSpinning] = useState(false)
  const [winner, setWinner] = useState<string | null>(null)
  
  // Audio refs (optional, if you have sound files)
  // const tickSound = useRef(new Audio('/tick.mp3'))

  const triggerConfetti = () => {
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#22d3ee', '#e879f9', '#f472b6']
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#22d3ee', '#e879f9', '#f472b6']
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }

  const startDraw = () => {
    if (names.length === 0) return
    setIsSpinning(true)
    setWinner(null)

    let speed = 50 // Start very fast (ms)
    let counter = 0
    // Determine winner beforehand or purely random now
    const randomWinnerIndex = Math.floor(Math.random() * names.length)
    const totalSpins = 30 + randomWinnerIndex // Minimum spins + offset

    const spin = (currentStep: number) => {
      // Pick a random name for the visual shuffle
      const randomName = names[Math.floor(Math.random() * names.length)]
      setDisplay(randomName)

      // Slow down logic
      if (currentStep < totalSpins) {
        // If we are getting close to the end, slow down exponentially
        if (currentStep > totalSpins - 10) {
          speed += 30
        } else if (currentStep > totalSpins - 5) {
          speed += 100
        }
        
        setTimeout(() => spin(currentStep + 1), speed)
      } else {
        // LAND ON WINNER
        setDisplay(names[randomWinnerIndex])
        setWinner(names[randomWinnerIndex])
        setIsSpinning(false)
        triggerConfetti()
      }
    }

    spin(0)
  }

  return (
    <div className="flex flex-col items-center justify-center gap-12 py-10">
      {/* THE MAIN DISPLAY WINDOW */}
      <div className="relative w-80 h-40 md:w-96 md:h-52 bg-black/80 rounded-2xl border-2 border-slate-700 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex items-center justify-center">
        
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900 via-slate-900 to-black animate-pulse" />

        {/* The Rolling Text */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={display} // Triggers animation on text change
            initial={{ y: 50, opacity: 0, filter: 'blur(10px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: -50, opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.1, ease: "linear" }}
            className={`z-10 text-4xl md:text-6xl font-black tracking-tighter text-center
              ${winner ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 scale-110" : "text-slate-200"}
            `}
          >
            {display}
          </motion.div>
        </AnimatePresence>
        
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>

      {/* ACTION BUTTON */}
      <button
        onClick={startDraw}
        disabled={isSpinning || names.length === 0}
        className={`
          relative group px-12 py-4 rounded-full font-bold text-xl tracking-widest transition-all duration-300
          ${isSpinning 
            ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
            : "bg-white text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"}
        `}
      >
        {isSpinning ? "ROLLING..." : "DRAW LOTS"}
        
        {/* Button Glow Effect */}
        {!isSpinning && (
          <div className="absolute inset-0 rounded-full blur-md bg-white/50 -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </button>
      
      {/* Winner Announcement */}
      {winner && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <p className="text-slate-400 text-sm uppercase tracking-widest mb-2">The Winner Is</p>
          <h2 className="text-3xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
            {winner}
          </h2>
        </motion.div>
      )}
    </div>
  )
}