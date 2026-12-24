'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

type RoomCodeProps = {
  code: string
  size?: 'md' | 'lg'
  action?: React.ReactNode
}

export function RoomCode({ code, size = 'lg', action }: RoomCodeProps) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          'flex flex-1 items-center justify-center gap-1 rounded-xl border border-primary/50 bg-background/70 neon-glow',
          size === 'lg' ? 'h-20 px-4' : 'h-12 px-3',
        )}
      >
        <span className="sr-only">Room code: </span>
        {code.split('').map((char, i) => (
          <span
            key={`${char}-${i}`}
            className={cn(
              'font-display font-bold text-foreground neon-text',
              size === 'lg' ? 'w-8 text-center text-3xl md:w-10 md:text-4xl' : 'w-5 text-center text-lg',
            )}
          >
            {char}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={copy}
          className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-ring outline-none"
          aria-label={copied ? 'Copied room code' : 'Copy room code'}
        >
          {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
        </button>
        {action}
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Room code copied to clipboard' : ''}
      </span>
    </div>
  )
}
