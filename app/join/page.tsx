import type { Metadata } from 'next'
import { JoinRoomForm } from '@/components/mafia/join-room-form'
import { PageShell } from '@/components/mafia/page-shell'
import { Panel } from '@/components/mafia/panel'

export const metadata: Metadata = { title: 'Join Room — Mafia Arena' }

export default async function JoinRoomPage({ searchParams }: PageProps<'/join'>) {
  const { code } = await searchParams

  return (
    <PageShell backHref="/" className="items-center justify-center">
      <Panel
        eyebrow="Enter the arena"
        title="Join a Room"
        description="Got a code from your host? Choose a name the others will know you by."
      >
        <JoinRoomForm initialCode={typeof code === 'string' ? code : ''} />
      </Panel>
    </PageShell>
  )
}
