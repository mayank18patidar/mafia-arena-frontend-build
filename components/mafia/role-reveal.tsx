'use client'

import { useState } from 'react'
import { Check, EyeOff, Moon } from 'lucide-react'
import { ArenaButton } from './arena-button'
import { ROLE_ICONS, RoleCard } from './role-card'
import { ROLES, summarizeDeck, type RoleId } from '@/lib/roles'

type RoleRevealProps = {
  code: string
  username: string
  roleId: RoleId
  deck: RoleId[]
}

export function RoleReveal({ code, username, roleId, deck }: RoleRevealProps) {
  const [revealed, setRevealed] = useState(false)
  const [hasSeenRole, setHasSeenRole] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const role = ROLES[roleId]

  function toggleCard() {
    setRevealed((prev) => !prev)
    setHasSeenRole(true)
  }

  function confirm() {
    setRevealed(false)
    setConfirmed(true)
  }

  return (
    <div className="flex flex-1 flex-col items-center gap-8 pt-2 md:pt-6">
      <header className="flex animate-fade-up flex-col items-center gap-2 text-center">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-accent">Room {code}</p>
        <h1 className="text-balance font-display text-2xl font-bold uppercase md:text-4xl">The cards are dealt</h1>
        <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
          {username}, shield your screen. Only you can know who you really are.
        </p>
      </header>

      <div className="w-full animate-fade-up [animation-delay:150ms]">
        <RoleCard role={role} revealed={revealed} onToggle={toggleCard} />
      </div>

      <div className="flex w-full max-w-sm animate-fade-up flex-col items-center gap-4 [animation-delay:300ms]">
        {revealed ? (
          <p className="text-pretty text-center text-sm leading-relaxed text-foreground">{role.goal}</p>
        ) : null}

        {confirmed ? (
          <p
            role="status"
            className="flex items-center gap-2 rounded-xl border border-border bg-card/70 px-4 py-3 text-sm text-muted-foreground"
          >
            <Moon className="size-4 text-primary" aria-hidden="true" />
            Waiting for the others. Night falls soon.
          </p>
        ) : (
          <div className="flex w-full flex-col gap-3 sm:flex-row">
            {revealed ? (
              <ArenaButton variant="outline" onClick={toggleCard} className="flex-1">
                <EyeOff aria-hidden="true" />
                Hide
              </ArenaButton>
            ) : null}
            <ArenaButton onClick={confirm} disabled={!hasSeenRole} className="flex-1">
              <Check aria-hidden="true" />
              I&apos;m Ready
            </ArenaButton>
          </div>
        )}
      </div>

      <section aria-labelledby="table-heading" className="mt-auto flex w-full max-w-xl flex-col items-center gap-3 pt-4">
        <h2 id="table-heading" className="font-display text-xs uppercase tracking-[0.25em] text-muted-foreground">
          At this table · {deck.length} players
        </h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {summarizeDeck(deck).map(({ role: r, count }) => {
            const Icon = ROLE_ICONS[r.id]
            return (
              <li
                key={r.id}
                className="flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-sm"
              >
                <Icon
                  className={r.team === 'mafia' ? 'size-4 text-destructive' : 'size-4 text-primary'}
                  aria-hidden="true"
                />
                <span className="font-display font-bold">{count}</span>
                <span className="text-muted-foreground">{count > 1 && r.id !== 'mafia' ? `${r.name}s` : r.name}</span>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
