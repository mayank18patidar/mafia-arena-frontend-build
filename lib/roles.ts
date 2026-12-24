import { MAX_PLAYERS, MIN_PLAYERS } from './room'

export type RoleId = 'mafia' | 'doctor' | 'detective' | 'villager'
export type Team = 'mafia' | 'town'

export type Role = {
  id: RoleId
  name: string
  team: Team
  ability: string
  goal: string
}

export const ROLES: Record<RoleId, Role> = {
  mafia: {
    id: 'mafia',
    name: 'Mafia',
    team: 'mafia',
    ability: 'Each night, choose one player to eliminate with your crew.',
    goal: 'Outnumber the town without being discovered.',
  },
  doctor: {
    id: 'doctor',
    name: 'Doctor',
    team: 'town',
    ability: 'Each night, protect one player from elimination.',
    goal: 'Keep the town alive and expose the Mafia.',
  },
  detective: {
    id: 'detective',
    name: 'Detective',
    team: 'town',
    ability: 'Each night, investigate one player to learn their side.',
    goal: 'Find the Mafia and guide the town vote.',
  },
  villager: {
    id: 'villager',
    name: 'Villager',
    team: 'town',
    ability: 'No night power. Your voice and your vote are your weapons.',
    goal: 'Read the table and vote out every member of the Mafia.',
  },
}

export function clampPlayerCount(count: number): number {
  if (!Number.isFinite(count)) return MIN_PLAYERS
  return Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, Math.floor(count)))
}

export function mafiaCountFor(playerCount: number): number {
  return Math.max(1, Math.floor(playerCount / 4))
}

export function buildRoleDeck(playerCount: number): RoleId[] {
  const mafia = mafiaCountFor(playerCount)
  const villagers = playerCount - mafia - 2
  return [
    ...Array<RoleId>(mafia).fill('mafia'),
    'doctor',
    'detective',
    ...Array<RoleId>(villagers).fill('villager'),
  ]
}

export function summarizeDeck(deck: RoleId[]): { role: Role; count: number }[] {
  return (Object.keys(ROLES) as RoleId[])
    .map((id) => ({ role: ROLES[id], count: deck.filter((r) => r === id).length }))
    .filter((entry) => entry.count > 0)
}

function hashString(value: string): number {
  let hash = 2166136261
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

// Placeholder until the game server deals roles; stable per room + player so a refresh keeps the same card.
export function dealMockRole(code: string, username: string, deck: RoleId[]): Role {
  return ROLES[deck[hashString(`${code}:${username.toLowerCase()}`) % deck.length]]
}
