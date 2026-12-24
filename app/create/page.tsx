import type { Metadata } from 'next'
import { connection } from 'next/server'
import { CreateRoomForm } from '@/components/mafia/create-room-form'
import { PageShell } from '@/components/mafia/page-shell'
import { Panel } from '@/components/mafia/panel'
import { generateRoomCode } from '@/lib/room'

export const metadata: Metadata = { title: 'Create Room — Mafia Arena' }

export default async function CreateRoomPage() {
  await connection()
  const code = generateRoomCode()

  return (
    <PageShell backHref="/" className="items-center justify-center">
      <Panel
        eyebrow="Host a game"
        title="Create a Room"
        description="You set the table. Pick a name, share the code, and wait for the family to arrive."
      >
        <CreateRoomForm initialCode={code} />
      </Panel>
    </PageShell>
  )
}
