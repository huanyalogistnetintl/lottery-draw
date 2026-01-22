import { getParticipant } from '@/lib/get/getParticipant'
import NeoInput from './components/NeoInput'
import Link from 'next/link'

export const dynamic = 'force-dynamic' 

export default async function Home() {
  const participants = await getParticipant()
  // Handle case where participants might be null
  const names = participants ? participants.map(participant => participant.name) : []

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center relative overflow-hidden selection:bg-cyan-500/30">
      
      {/* Ambient Background Lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 py-20 flex flex-col items-center z-10">
        
        <header className="mb-12 text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 tracking-tighter">
            LUCKY <span className="text-cyan-500">DRAW</span>
          </h1>
          <p className="text-slate-400">Enter your name and test your fate.</p>
        </header>

        {/* Input Section */}
        <div className="mb-16 w-full flex justify-center">
          <NeoInput />
        </div>
        
        {/* Current Pool Count */}
        <Link href="/participants">
          <div className="mt-12 p-4 border border-slate-800 rounded-lg bg-slate-900/50 backdrop-blur-sm hover:bg-slate-800/50 hover:border-cyan-500/50 transition-all cursor-pointer">
            <p className="text-slate-400 text-sm">
              Current Pool: <span className="text-white font-mono">{names.length}</span> participants
            </p>
          </div>
        </Link>
      </div>
    </main>
  )
}