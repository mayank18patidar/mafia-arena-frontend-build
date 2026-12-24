'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { ArenaButton } from './arena-button'
import { Field } from './field'
import {
  lobbyHref,
  normalizeRoomCode,
  ROOM_CODE_LENGTH,
  USERNAME_MAX,
  validateRoomCode,
  validateUsername,
} from '@/lib/room'

type Errors = { name?: string | null; code?: string | null }

export function JoinRoomForm({ initialCode = '' }: { initialCode?: string }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [code, setCode] = useState(normalizeRoomCode(initialCode))
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = { name: validateUsername(name), code: validateRoomCode(code) }
    setErrors(next)
    if (next.name || next.code) return
    setPending(true)
    router.push(lobbyHref(code, name))
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <Field
        label="Your name"
        placeholder="e.g. Lucky Luciano"
        autoComplete="nickname"
        maxLength={USERNAME_MAX}
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          if (errors.name) setErrors((prev) => ({ ...prev, name: null }))
        }}
        error={errors.name}
      />

      <Field
        label="Room code"
        placeholder="XXXXXX"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        maxLength={ROOM_CODE_LENGTH}
        value={code}
        onChange={(e) => {
          setCode(normalizeRoomCode(e.target.value))
          if (errors.code) setErrors((prev) => ({ ...prev, code: null }))
        }}
        error={errors.code}
        hint={`${ROOM_CODE_LENGTH}-character code from your host.`}
        className="text-center font-display text-xl tracking-[0.5em] placeholder:tracking-[0.5em]"
      />

      <ArenaButton type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? 'Joining…' : 'Join Room'}
        {!pending && <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />}
      </ArenaButton>
    </form>
  )
}
