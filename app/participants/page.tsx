import { PrismaClient } from '@/app/generated/prisma'
import Link from 'next/link'
import { ArrowLeft, User, Clock, Trophy } from 'lucide-react'

const prisma = new PrismaClient()

export const dynamic = 'force-dynamic' // Ensures the list is always fresh

export default async function ParticipantsPage() {
  // Fetch participants sorted by newest first
  const participants = await prisma.participant.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-12">
          <Link 
            href="/" 
            className="group flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold tracking-wider">BACK TO DRAW</span>
          </Link>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900/50 rounded-full border border-slate-800">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="text-slate-400 text-sm font-mono">
              Total: <span className="text-white font-bold">{participants.length}</span>
            </span>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
          PARTICIPANTS <span className="text-cyan-500">ROSTER</span>
        </h1>

        {/* Empty State */}
        {participants.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/20">
            <User className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500 text-xl">The pool is currently empty.</p>
            <Link href="/" className="text-cyan-500 hover:underline mt-2 inline-block">
              Be the first to join
            </Link>
          </div>
        ) : (
          /* Grid Layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {participants.map((p, index) => (
              <div 
                key={p.id}
                className="group relative p-5 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm hover:border-cyan-500/50 hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_20px_-5px_rgba(8,145,178,0.3)]"
              >
                {/* Index Number Watermark */}
                <span className="absolute top-2 right-4 text-6xl font-black text-white/5 pointer-events-none select-none group-hover:text-cyan-500/10 transition-colors">
                  {participants.length - index}
                </span>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                    {p.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-100 truncate w-32 md:w-40 group-hover:text-cyan-400 transition-colors">
                      {p.name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono mt-4 pt-4 border-t border-slate-800 group-hover:border-slate-700 transition-colors">
                  <Clock className="w-3 h-3" />
                  {new Date(p.createdAt).toLocaleDateString()} • {new Date(p.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}