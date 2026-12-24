import { Crown, UserRound } from 'lucide-react'
import type { Player } from '@/lib/room'
import { cn } from '@/lib/utils'

type PlayerCardProps = {
  player: Player
  seat: number
  isYou?: boolean
}

export function PlayerCard({ player, seat, isYou }: PlayerCardProps) {
  return (
    <li
      className={cn(
        'relative flex animate-seat-in flex-col items-center gap-3 rounded-2xl border bg-card p-4 text-center transition-all duration-300 hover:-translate-y-1',
        isYou ? 'border-primary neon-glow' : 'border-border hover:border-primary/50',
      )}
      style={{ animationDelay: `${seat * 0.05}s` }}
    >
      <span className="absolute left-3 top-2 font-display text-[10px] text-muted-foreground">
        {String(seat + 1).padStart(2, '0')}
      </span>
      {player.isHost ? (
        <span className="absolute right-3 top-2 text-accent" title="Host">
          <Crown className="size-4" aria-hidden="true" />
          <span className="sr-only">Host</span>
        </span>
      ) : null}

      <div
        className={cn(
          'flex size-14 items-center justify-center rounded-full border-2 font-display text-lg font-bold uppercase',
          isYou ? 'border-primary bg-primary/20 text-primary' : 'border-border bg-secondary text-foreground',
        )}
        aria-hidden="true"
      >
        {player.name.slice(0, 2)}
      </div>

      <div className="flex w-full flex-col items-center gap-1">
        <p className="w-full truncate font-medium text-foreground">{player.name}</p>
        <p className={cn('flex items-center gap-1.5 text-xs', player.isReady ? 'text-accent' : 'text-muted-foreground')}>
          <span
            className={cn('size-1.5 rounded-full', player.isReady ? 'animate-pulse-ring bg-accent' : 'bg-muted-foreground')}
            aria-hidden="true"
          />
          {isYou ? 'You · ' : ''}
          {player.isReady ? 'Ready' : 'Not ready'}
        </p>
      </div>
    </li>
  )
}

export function EmptySeat({ seat }: { seat: number }) {
  return (
    <li
      className="flex animate-seat-in flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 p-4 text-center"
      style={{ animationDelay: `${seat * 0.05}s` }}
    >
      <div className="flex size-14 items-center justify-center rounded-full border-2 border-dashed border-border/70 text-muted-foreground/50">
        <UserRound className="size-5" aria-hidden="true" />
      </div>
      <p className="text-xs uppercase tracking-widest text-muted-foreground/60">Open seat</p>
    </li>
  )
}
