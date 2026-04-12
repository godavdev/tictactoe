export interface Player {
  id: string
  name: string
}

export type GameStatus = "waiting" | "playing" | "finished"

export interface GameState {
  board: string[][]
  currentPlayer: Player | null
  players: Player[]
  status: GameStatus
}

export type GameCallBack = (gameState: GameState) => void
