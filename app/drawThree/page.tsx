import { getParticipant } from '@/lib/get/getParticipant'
import LotteryMachine from '../components/LotteryMachine'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function DrawThreePage() {
  const participants = await getParticipant()
  const names = participants ? participants.map(participant => participant.name) : []

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center relative overflow-hidden selection:bg-cyan-500/30">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-900/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 py-20 flex flex-col items-center z-10">
        <LotteryMachine 
          names={names} 
          excludedNames={["曾紫倩"]}
          accentColor="text-purple-400"
          prizeLabel={<>THIRD <span className="text-purple-500">PRIZE</span></>}
        />
      </div>
    </main>
  )
}