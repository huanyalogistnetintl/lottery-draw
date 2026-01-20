'use client'
import { motion } from 'framer-motion'
import { createParticipant } from '@/lib/action/participant'
import { useActionState } from 'react'
import { useEffect, useRef } from 'react'

export default function NeoInput() {
  const ref = useRef<HTMLFormElement>(null)
  const [state, formAction] = useActionState(createParticipant, null)

  useEffect(() => {
    if (state && !state.Error && !state.message) {
      ref.current?.reset()
    }
  }, [state])

  return (
    <motion.form 
      ref={ref}
      action={formAction}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative z-10 w-full max-w-md"
    >
      <div className="flex gap-2">
        <div className="flex-1">
          <input 
            type="text" 
            name="name"
            placeholder="Enter Name..." 
            className="w-full bg-slate-900/50 border border-slate-700 text-cyan-400 placeholder-slate-600 px-4 py-3 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all backdrop-blur-sm"
            autoComplete="off"
          />
          {state?.Error?.name && (
            <p className="text-red-400 text-sm mt-1">{state.Error.name[0]}</p>
          )}
        </div>
        <button 
          type="submit"
          className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-colors shadow-[0_0_15px_rgba(8,145,178,0.5)]"
        >
          JOIN
        </button>
      </div>
      {state?.message && (
        <p className="text-red-400 text-sm mt-2">{state.message}</p>
      )}
    </motion.form>
  )
}