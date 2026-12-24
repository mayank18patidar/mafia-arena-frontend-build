import type { Player } from './room'

// Placeholder occupants until a realtime backend supplies the room roster.
export const MOCK_PLAYERS: Player[] = [
  { id: 'mock-1', name: 'Vito', isHost: false, isReady: true },
  { id: 'mock-2', name: 'Luna', isHost: false, isReady: true },
  { id: 'mock-3', name: 'Silk', isHost: false, isReady: false },
  { id: 'mock-4', name: 'Nyx', isHost: false, isReady: true },
  { id: 'mock-5', name: 'Rook', isHost: false, isReady: false },
]
