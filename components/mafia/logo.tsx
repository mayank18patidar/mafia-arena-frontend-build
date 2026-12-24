import Link from 'next/link'
import { VenetianMask } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}
      aria-label="Mafia Arena home"
    >
      <span className="flex size-9 items-center justify-center rounded-lg border border-primary/60 bg-primary/15 text-primary neon-glow transition-colors group-hover:text-accent">
        <VenetianMask className="size-5" aria-hidden="true" />
      </span>
      <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-foreground">
        Mafia<span className="text-primary">Arena</span>
      </span>
    </Link>
  )
}
