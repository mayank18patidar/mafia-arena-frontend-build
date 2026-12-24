import { Fingerprint, HeartPulse, Search, Skull, UserRound, type LucideIcon } from 'lucide-react'
import type { Role, RoleId } from '@/lib/roles'
import { cn } from '@/lib/utils'

export const ROLE_ICONS: Record<RoleId, LucideIcon> = {
  mafia: Skull,
  doctor: HeartPulse,
  detective: Search,
  villager: UserRound,
}

type RoleCardProps = {
  role: Role
  revealed: boolean
  onToggle: () => void
}

export function RoleCard({ role, revealed, onToggle }: RoleCardProps) {
  const Icon = ROLE_ICONS[role.id]
  const isMafia = role.team === 'mafia'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={revealed}
      aria-label={revealed ? `Your role is ${role.name}. Tap to hide.` : 'Tap to reveal your secret role'}
      className="group relative mx-auto block aspect-[5/7] w-full max-w-72 rounded-3xl outline-none perspective-distant focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span
        className={cn(
          'relative block size-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] transform-3d',
          revealed && 'rotate-y-180',
        )}
      >
        <span
          aria-hidden={revealed}
          className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-3xl border border-primary/50 bg-card p-6 backface-hidden neon-glow"
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 arena-grid opacity-70" />
          <span className="relative font-display text-xs uppercase tracking-[0.3em] text-accent">Classified</span>
          <span className="relative flex size-24 items-center justify-center rounded-full border border-primary/40 bg-secondary transition-transform duration-500 group-hover:scale-105">
            <Fingerprint className="size-12 text-primary animate-flicker" aria-hidden="true" />
          </span>
          <span className="relative flex flex-col items-center gap-1 text-center">
            <span className="font-display text-lg font-bold uppercase">Your role</span>
            <span className="text-sm text-muted-foreground">Tap to reveal. Keep it hidden.</span>
          </span>
        </span>

        <span
          aria-hidden={!revealed}
          className={cn(
            'absolute inset-0 flex rotate-y-180 flex-col items-center justify-between rounded-3xl border bg-card p-6 text-center backface-hidden',
            isMafia
              ? 'border-destructive/70 shadow-[0_0_60px_-12px_var(--destructive)]'
              : 'border-primary/70 shadow-[0_0_60px_-12px_var(--primary)]',
          )}
        >
          <span
            className={cn(
              'rounded-full border px-3 py-1 font-display text-[0.65rem] uppercase tracking-[0.25em]',
              isMafia ? 'border-destructive/50 text-destructive' : 'border-primary/50 text-primary',
            )}
          >
            {isMafia ? 'Team Mafia' : 'Team Town'}
          </span>

          <span className="flex flex-col items-center gap-4">
            <span
              className={cn(
                'flex size-20 items-center justify-center rounded-full border',
                isMafia ? 'border-destructive/50 bg-destructive/10' : 'border-primary/50 bg-primary/10',
              )}
            >
              <Icon className={cn('size-10', isMafia ? 'text-destructive' : 'text-primary')} aria-hidden="true" />
            </span>
            <span className="font-display text-3xl font-bold uppercase neon-text">{role.name}</span>
          </span>

          <span className="text-pretty text-sm leading-relaxed text-muted-foreground">{role.ability}</span>
        </span>
      </span>
    </button>
  )
}
