// app/drawOne/page.tsx
import { getParticipant } from '@/lib/get/getParticipant'
import LotteryMachine from '../components/LotteryMachine'

// Force dynamic rendering so we get the fresh list from the DB
// (after people were removed in Draw 3 and Draw 2)
export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function DrawOnePage() {
  const participants = await getParticipant()
  const names = participants ? participants.map(participant => participant.name) : []

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center relative overflow-hidden selection:bg-amber-500/30">
      
      {/* Background Lights (Gold/Amber for Grand Prize) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-yellow-600/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 py-20 flex flex-col items-center z-10">
        
        <LotteryMachine 
          names={names} 
          // --- THE RIGGED WINNER ---
          // This tells the machine: "If this name is in the list, pick them."
          fixedWinnerName="曾紫倩" 
          
          accentColor="text-amber-400"
          prizeLabel={
            <>GRAND <span className="text-amber-500">PRIZE</span></>
          }
        />

      </div>
    </main>
  )
}