import Image from 'next/image'
import { DoorOpen, Plus } from 'lucide-react'
import { ArenaLink } from './arena-button'
import { MAX_PLAYERS, MIN_PLAYERS } from '@/lib/room'

const facts = [
  { label: 'Players', value: `${MIN_PLAYERS}–${MAX_PLAYERS}` },
  { label: 'Roles', value: 'Mafia · Doctor · Detective' },
  { label: 'Rounds', value: 'Night & Day' },
]

export function Hero() {
  return (
    <section className="grid flex-1 items-center gap-10 py-6 md:grid-cols-2 md:gap-6 md:py-12">
      <div className="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
        <p
          className="animate-fade-up font-display text-xs uppercase tracking-[0.35em] text-accent"
          style={{ animationDelay: '0.05s' }}
        >
          Multiplayer social deduction
        </p>

        <h1
          className="mt-5 animate-fade-up font-display text-5xl font-black uppercase leading-[0.95] sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '0.15s' }}
        >
          <span className="block text-foreground">Mafia</span>
          <span className="block animate-flicker text-primary neon-text">Arena</span>
        </h1>

        <p
          className="mt-6 animate-fade-up text-balance font-display text-base uppercase tracking-[0.2em] text-foreground/90 md:text-lg"
          style={{ animationDelay: '0.3s' }}
        >
          Trust No One. Reveal Nothing.
        </p>

        <p
          className="mt-4 max-w-md animate-fade-up text-pretty leading-relaxed text-muted-foreground"
          style={{ animationDelay: '0.4s' }}
        >
          Gather your crew, take your seat, and survive the night. Somewhere at this table, someone is lying.
        </p>

        <div
          className="mt-9 flex w-full animate-fade-up flex-col gap-3 sm:w-auto sm:flex-row"
          style={{ animationDelay: '0.55s' }}
        >
          <ArenaLink href="/create" size="lg">
            <Plus aria-hidden="true" />
            Create Room
          </ArenaLink>
          <ArenaLink href="/join" size="lg" variant="outline">
            <DoorOpen aria-hidden="true" />
            Join Room
          </ArenaLink>
        </div>

        <dl
          className="mt-10 grid w-full max-w-md animate-fade-up grid-cols-3 gap-4 border-t border-border pt-6"
          style={{ animationDelay: '0.7s' }}
        >
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="text-xs uppercase tracking-widest text-muted-foreground">{fact.label}</dt>
              <dd className="text-pretty text-sm font-medium text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="order-1 flex animate-fade-up justify-center md:order-2" style={{ animationDelay: '0.1s' }}>
        <div className="relative aspect-square w-full max-w-xs overflow-hidden rounded-3xl border border-primary/40 shadow-[0_0_120px_-30px_var(--primary)] sm:max-w-sm md:max-w-md">
          <Image
            src="/images/mafia-hero.png"
            alt="A shadowy figure in a fedora, backlit by neon purple light"
            fill
            priority
            sizes="(min-width: 768px) 28rem, 80vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
        </div>
      </div>
    </section>
  )
}
