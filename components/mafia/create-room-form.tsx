'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { ArenaButton } from './arena-button'
import { Field } from './field'
import { RoomCode } from './room-code'
import { generateRoomCode, lobbyHref, MAX_PLAYERS, USERNAME_MAX, validateUsername } from '@/lib/room'

export function CreateRoomForm({ initialCode }: { initialCode: string }) {
  const router = useRouter()
  const [code, setCode] = useState(initialCode)
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nameError = validateUsername(name)
    setError(nameError)
    if (nameError) return
    setPending(true)
    router.push(lobbyHref(code, name, true))
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Your room code</span>
        <RoomCode
          code={code}
          action={
            <button
              type="button"
              onClick={() => setCode(generateRoomCode())}
              className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-ring outline-none"
              aria-label="Generate a new room code"
            >
              <RefreshCw className="size-4" />
            </button>
          }
        />
        <p className="text-sm text-muted-foreground">Share this code with up to {MAX_PLAYERS - 1} friends.</p>
      </div>

      <Field
        label="Your name"
        placeholder="e.g. Don Corleone"
        autoComplete="nickname"
        maxLength={USERNAME_MAX}
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          if (error) setError(null)
        }}
        error={error}
      />

      <ArenaButton type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? 'Opening lobby…' : 'Create Room'}
        {!pending && <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />}
      </ArenaButton>
    </form>
  )
}
