export const MAX_PLAYERS = 15
export const MIN_PLAYERS = 4
export const ROOM_CODE_LENGTH = 6
export const USERNAME_MIN = 2
export const USERNAME_MAX = 16

// Excludes look-alike characters (0/O, 1/I/L) so codes are easy to read aloud.
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

export type Player = {
  id: string
  name: string
  isHost: boolean
  isReady: boolean
}

export function generateRoomCode(): string {
  const values = crypto.getRandomValues(new Uint32Array(ROOM_CODE_LENGTH))
  return Array.from(values, (v) => CODE_ALPHABET[v % CODE_ALPHABET.length]).join('')
}

export function normalizeRoomCode(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, ROOM_CODE_LENGTH)
}

export function validateRoomCode(code: string): string | null {
  if (code.length !== ROOM_CODE_LENGTH) return `Room code must be ${ROOM_CODE_LENGTH} characters.`
  return null
}

export function validateUsername(name: string): string | null {
  const trimmed = name.trim()
  if (trimmed.length < USERNAME_MIN) return `Name must be at least ${USERNAME_MIN} characters.`
  if (trimmed.length > USERNAME_MAX) return `Name must be ${USERNAME_MAX} characters or fewer.`
  if (!/^[\p{L}\p{N} _.-]+$/u.test(trimmed)) return 'Use letters, numbers, spaces, - _ or . only.'
  return null
}

export function lobbyHref(code: string, name: string, isHost = false): string {
  const params = new URLSearchParams({ name: name.trim() })
  if (isHost) params.set('host', '1')
  return `/lobby/${code}?${params.toString()}`
}

export function revealHref(code: string, name: string, playerCount: number, isHost = false): string {
  const params = new URLSearchParams({ name: name.trim(), players: String(playerCount) })
  if (isHost) params.set('host', '1')
  return `/reveal/${code}?${params.toString()}`
}
