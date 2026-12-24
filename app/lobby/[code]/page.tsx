import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Lobby } from '@/components/mafia/lobby'
import { PageShell } from '@/components/mafia/page-shell'
import { normalizeRoomCode, validateRoomCode, validateUsername } from '@/lib/room'

export async function generateMetadata({ params }: PageProps<'/lobby/[code]'>): Promise<Metadata> {
  const { code } = await params
  return { title: `Room ${normalizeRoomCode(code)} — Mafia Arena` }
}

export default async function LobbyPage({ params, searchParams }: PageProps<'/lobby/[code]'>) {
  const { code: rawCode } = await params
  const { name, host } = await searchParams
  const code = normalizeRoomCode(rawCode)
  const username = typeof name === 'string' ? name.trim() : ''

  if (validateRoomCode(code)) redirect('/join')
  if (validateUsername(username)) redirect(`/join?code=${code}`)

  return (
    <PageShell backHref="/">
      <Lobby code={code} username={username} isHost={host === '1'} />
    </PageShell>
  )
}
