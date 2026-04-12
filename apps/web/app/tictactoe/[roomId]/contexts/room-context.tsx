"use client"

import { useParams } from "next/navigation"
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { elysiaClient } from "@/libs/elysia"
import { usePlayerContext } from "../../contexts/player-context"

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

interface ContextValue {
  gameState: GameState | null
  makeMove: ({ row, col }: { row: number; col: number }) => void
  playerId: string | null
  restartGame: () => void
}

const Context = createContext<ContextValue | undefined>(undefined)

export const useTicTacToeContext = () => {
  const ctx = useContext(Context)
  if (!ctx) {
    throw new Error(
      "useTicTacToeContext must be used within a TicTacToeProvider",
    )
  }
  return ctx
}

const connection = ({ roomId, player }: { roomId: string; player: Player }) =>
  elysiaClient(player).tictactoe({
    roomId,
  })

export const TicTacToeProvider = ({ children }: { children: ReactNode }) => {
  const params = useParams()
  const { player } = usePlayerContext()
  const roomId = params.roomId?.toString() ?? ""
  const [gameState, setState] = useState<GameState | null>(null)
  const wsRef = useRef<ReturnType<
    ReturnType<typeof connection>["subscribe"]
  > | null>(null)

  useEffect(() => {
    if (!(roomId && player)) {
      return
    }

    wsRef.current = connection({
      roomId,
      player,
    }).subscribe({
      query: {
        token: JSON.stringify(player),
      },
    })

    wsRef.current.on("open", () => {
      console.log("WebSocket connection opened")
    })

    wsRef.current.on("message", (message) => {
      switch (message.data.type) {
        case "gameState": {
          setState(message.data)
          break
        }
        default: {
          console.warn(
            "Received unknown message type from server",
            message.data,
          )
        }
      }
    })

    return () => {
      wsRef.current?.close()
    }
  }, [
    roomId,
    player,
  ])

  const makeMove = ({ col, row }: { row: number; col: number }) => {
    wsRef.current?.send({
      type: "move",
      payload: {
        row,
        col,
      },
    })
  }

  const restartGame = () => {
    wsRef.current?.send({
      type: "restart",
    })
  }

  return (
    <Context.Provider
      value={{
        gameState,
        makeMove,
        restartGame,
        playerId: player?.id ?? null,
      }}
    >
      {children}
    </Context.Provider>
  )
}
