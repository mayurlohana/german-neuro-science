import { Navigation } from '@/components/Navigation'
import { RegistrationForm } from '@/components/RegistrationForm'
import { MapWrapper } from '@/components/MapWrapper'
import { StatsOverlay } from '@/components/StatsOverlay'

export default function Home() {
  return (
    <div className="flex h-screen flex-col">
      <Navigation />

      <main className="flex flex-1 overflow-hidden relative">
        <RegistrationForm />

        <div className="hidden lg:block flex-1 relative">
          <MapWrapper />
          <StatsOverlay />
        </div>
      </main>
    </div>
  )
}
