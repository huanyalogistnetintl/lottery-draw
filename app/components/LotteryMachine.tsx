'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { removeParticipant } from '@/lib/action/participant'

interface Props {
  names: string[]
  prizeLabel: React.ReactNode
  accentColor?: string
  fixedWinnerName?: string
  excludedNames?: string[] // <--- NEW PROP
}

export default function LotteryMachine({ 
  names, 
  prizeLabel, 
  accentColor = "text-cyan-400",
  fixedWinnerName,
  excludedNames = [] // Default to empty array
}: Props) {
  const [availableNames, setAvailableNames] = useState<string[]>(names)
  const [display, setDisplay] = useState<string>("READY?")
  const [isSpinning, setIsSpinning] = useState(false)
  const [winner, setWinner] = useState<string | null>(null)
  const [round, setRound] = useState(1)

  useEffect(() => {
    setAvailableNames(names)
  }, [names])

  const triggerConfetti = () => {
    const duration = 3000
    const end = Date.now() + duration
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#22d3ee', '#e879f9', '#f472b6'] })
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#22d3ee', '#e879f9', '#f472b6'] })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }

  const startDraw = () => {
    if (availableNames.length === 0) {
      setDisplay("EMPTY")
      return
    }

    setIsSpinning(true)
    setWinner(null)

    let speed = 50 
    
    // --- DETERMINE WINNER ---
    let winnerName = ""

    // 1. First, create a pool of people who are ACTUALLY allowed to win
    //    (Everyone available MINUS the excluded names)
    const eligibleWinners = availableNames.filter(name => !excludedNames.includes(name))
    
    // Safety check: If everyone left is excluded (e.g., only reserved person remains), 
    // we must allow them to win or the machine breaks.
    const pool = eligibleWinners.length > 0 ? eligibleWinners : availableNames

    // 2. Determine who wins
    if (fixedWinnerName && availableNames.includes(fixedWinnerName)) {
      // RIGGED WIN
      winnerName = fixedWinnerName
    } else {
      // RANDOM WIN (Picked from the filtered pool)
      const randomWinnerIndex = Math.floor(Math.random() * pool.length)
      winnerName = pool[randomWinnerIndex]
    }

    const totalSpins = 30 + Math.floor(Math.random() * 10)

    const spin = async (currentStep: number) => {
      // Visual shuffle: We use 'availableNames' (including excluded ones)
      // This keeps the suspense! The reserved person flashes by, but won't stop on them.
      const randomName = availableNames[Math.floor(Math.random() * availableNames.length)]
      setDisplay(randomName)

      if (currentStep < totalSpins) {
        if (currentStep > totalSpins - 10) speed += 30
        else if (currentStep > totalSpins - 5) speed += 100
        setTimeout(() => spin(currentStep + 1), speed)
      } else {
        // --- LAND ON WINNER ---
        setDisplay(winnerName)
        setWinner(winnerName)
        setIsSpinning(false)
        triggerConfetti()

        setAvailableNames((prev) => prev.filter((n) => n !== winnerName))
        setRound((r) => r + 1)
        await removeParticipant(winnerName)
      }
    }

    spin(0)
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8 w-full max-w-4xl">
      <header className="mb-4 text-center space-y-4">
        <p className={`font-mono tracking-widest text-sm uppercase ${accentColor}`}>
          Lottery Round {round}
        </p>
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 tracking-tighter">
          {prizeLabel}
        </h1>
      </header>
      
      <div className="text-slate-500 text-sm tracking-widest font-mono">
        {availableNames.length} PARTICIPANTS REMAINING
      </div>

      <div className="relative w-80 h-40 md:w-96 md:h-52 bg-black/80 rounded-2xl border-2 border-slate-700 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900 via-slate-900 to-black animate-pulse" />

        <AnimatePresence mode="popLayout">
          <motion.div
            key={display} 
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
        
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>

      <button
        onClick={startDraw}
        disabled={isSpinning || availableNames.length === 0}
        className={`
          relative group px-12 py-4 rounded-full font-bold text-xl tracking-widest transition-all duration-300
          ${isSpinning || availableNames.length === 0
            ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
            : "bg-white text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"}
        `}
      >
        {isSpinning ? "ROLLING..." : availableNames.length === 0 ? "EMPTY" : "DRAW LOTS"}
        
        {!isSpinning && availableNames.length > 0 && (
          <div className="absolute inset-0 rounded-full blur-md bg-white/50 -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </button>
      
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