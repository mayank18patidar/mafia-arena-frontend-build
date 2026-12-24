import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { PageShell } from '@/components/mafia/page-shell'
import { RoleReveal } from '@/components/mafia/role-reveal'
import { lobbyHref, normalizeRoomCode, validateRoomCode, validateUsername } from '@/lib/room'
import { buildRoleDeck, clampPlayerCount, dealMockRole } from '@/lib/roles'

export const metadata: Metadata = {
  title: 'Your Role — Mafia Arena',
}

export default async function RevealPage({ params, searchParams }: PageProps<'/reveal/[code]'>) {
  const { code: rawCode } = await params
  const { name, players, host } = await searchParams
  const code = normalizeRoomCode(rawCode)
  const username = typeof name === 'string' ? name.trim() : ''

  if (validateRoomCode(code)) redirect('/join')
  if (validateUsername(username)) redirect(`/join?code=${code}`)

  const deck = buildRoleDeck(clampPlayerCount(Number(players)))
  const role = dealMockRole(code, username, deck)

  return (
    <PageShell backHref={lobbyHref(code, username, host === '1')}>
      <RoleReveal code={code} username={username} roleId={role.id} deck={deck} />
    </PageShell>
  )
}
