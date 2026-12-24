'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, LogOut, Play } from 'lucide-react'
import { ArenaButton, ArenaLink } from './arena-button'
import { EmptySeat, PlayerCard } from './player-card'
import { RoomCode } from './room-code'
import { MOCK_PLAYERS } from '@/lib/mock-players'
import { MAX_PLAYERS, MIN_PLAYERS, revealHref, type Player } from '@/lib/room'
import { cn } from '@/lib/utils'

type LobbyProps = {
  code: string
  username: string
  isHost: boolean
}

const SELF_ID = 'self'

function buildInitialRoster(username: string, isHost: boolean): Player[] {
  const self: Player = { id: SELF_ID, name: username, isHost, isReady: isHost }
  const others = MOCK_PLAYERS.map((p, i) => ({ ...p, isHost: !isHost && i === 0 }))
  return isHost ? [self, ...others] : [others[0], self, ...others.slice(1)]
}

export function Lobby({ code, username, isHost }: LobbyProps) {
  const [players, setPlayers] = useState(() => buildInitialRoster(username, isHost).slice(0, MAX_PLAYERS))
  const [isStarting, setIsStarting] = useState(false)
  const router = useRouter()

  const self = players.find((p) => p.id === SELF_ID)
  const readyCount = players.filter((p) => p.isReady).length
  const allReady = players.length >= MIN_PLAYERS && readyCount === players.length
  const canStart = isHost && allReady && !isStarting
  const emptySeats = MAX_PLAYERS - players.length
  const nextMockToReady = players.find((p) => p.id !== SELF_ID && !p.isReady)?.id

  // Simulates other players readying up until the realtime backend drives the roster.
  useEffect(() => {
    if (!nextMockToReady) return
    const timer = setTimeout(() => {
      setPlayers((prev) => prev.map((p) => (p.id === nextMockToReady ? { ...p, isReady: true } : p)))
    }, 2500)
    return () => clearTimeout(timer)
  }, [nextMockToReady])

  // Simulates the host starting the game once everyone, including you, is ready.
  useEffect(() => {
    if (isHost || !allReady) return
    const timer = setTimeout(() => {
      setIsStarting(true)
      router.push(revealHref(code, username, players.length))
    }, 2000)
    return () => clearTimeout(timer)
  }, [isHost, allReady, router, code, username, players.length])

  function toggleReady() {
    setPlayers((prev) => prev.map((p) => (p.id === SELF_ID ? { ...p, isReady: !p.isReady } : p)))
  }

  function startGame() {
    setIsStarting(true)
    router.push(revealHref(code, username, players.length, true))
  }

  return (
    <div className="flex flex-col gap-8 pt-2 md:pt-6">
      <section className="flex animate-fade-up flex-col gap-6 rounded-2xl border border-border bg-card/70 p-5 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:p-6">
        <div className="flex flex-col gap-2">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-accent">Waiting lobby</p>
          <h1 className="text-balance font-display text-2xl font-bold uppercase md:text-3xl">The family gathers</h1>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            {isHost ? 'Share the code. Start when everyone is ready.' : 'Sit tight — the host will start the game.'}
          </p>
        </div>
        <div className="w-full md:w-80">
          <RoomCode code={code} size="md" />
        </div>
      </section>

      <section aria-labelledby="players-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <h2 id="players-heading" className="font-display text-sm font-medium uppercase tracking-[0.2em]">
            Players
          </h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="font-display text-lg font-bold text-foreground">{players.length}</span>
            <span> / {MAX_PLAYERS}</span>
            <span className="mx-2 text-border" aria-hidden="true">
              |
            </span>
            {readyCount} ready
          </p>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-secondary" aria-hidden="true">
          <div
            className="h-full rounded-full bg-primary shadow-[0_0_12px_var(--primary)] transition-all duration-500"
            style={{ width: `${(players.length / MAX_PLAYERS) * 100}%` }}
          />
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {players.map((player, i) => (
            <PlayerCard key={player.id} player={player} seat={i} isYou={player.id === SELF_ID} />
          ))}
          {Array.from({ length: emptySeats }, (_, i) => (
            <EmptySeat key={`empty-${i}`} seat={players.length + i} />
          ))}
        </ul>
      </section>

      <section className="sticky bottom-4 z-20 flex flex-col gap-3 rounded-2xl border border-border bg-background/85 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <ArenaLink href="/" variant="ghost" className="order-3 sm:order-1">
          <LogOut aria-hidden="true" />
          Leave
        </ArenaLink>

        <div className="order-1 flex flex-col gap-3 sm:order-2 sm:flex-row">
          {!isHost && self ? (
            <ArenaButton
              variant={self.isReady ? 'outline' : 'primary'}
              onClick={toggleReady}
              aria-pressed={self.isReady}
            >
              <Check aria-hidden="true" />
              {self.isReady ? 'Ready' : 'Mark Ready'}
            </ArenaButton>
          ) : null}
          {isHost ? (
            <ArenaButton onClick={startGame} disabled={!canStart} className={cn(canStart && 'animate-pulse-ring')}>
              <Play aria-hidden="true" />
              Start Game
            </ArenaButton>
          ) : null}
        </div>

        <p className="order-2 text-center text-xs text-muted-foreground sm:hidden">
          {isHost && !canStart ? `Need ${MIN_PLAYERS}+ players, all ready` : null}
        </p>
      </section>

      {isHost && !canStart ? (
        <p className="-mt-4 hidden text-center text-sm text-muted-foreground sm:block">
          Need at least {MIN_PLAYERS} players and everyone ready to start.
        </p>
      ) : null}

      {!isHost && allReady ? (
        <p role="status" className="-mt-4 text-center text-sm text-accent">
          Everyone is ready. The host is dealing the cards…
        </p>
      ) : null}
    </div>
  )
}
