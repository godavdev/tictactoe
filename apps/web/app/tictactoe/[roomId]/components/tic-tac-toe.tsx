/** biome-ignore-all lint/suspicious/noArrayIndexKey: No need */
/** biome-ignore-all lint/style/noNestedTernary: No need */
"use client"

import { Button } from "@/components/ui/button"
import { useTicTacToeContext } from "../contexts/room-context"
import { TicTacToeBoard } from "./board"
import { TicTacToeHeaders } from "./headers"
import { TicTacToeWaitingScreen } from "./waiting-screen"

export const TicTacToe = () => {
  const { gameState, restartGame, playerId } = useTicTacToeContext()

  if (gameState == null) {
    return null
  }

  if (gameState.status === "waiting") {
    return <TicTacToeWaitingScreen />
  }

  const isCurrentPlayer = gameState.currentPlayer?.id === playerId

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <TicTacToeHeaders />
      <TicTacToeBoard />
      {gameState.status === "finished" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="flex flex-col items-center gap-4 rounded-lg bg-white p-8 shadow-lg">
            <h1 className="text-center font-bold text-4xl">
              {isCurrentPlayer && gameState.currentPlayer !== null
                ? "You win!"
                : gameState.currentPlayer === null
                  ? "It's a draw!"
                  : "You lose!"}
            </h1>
            <Button
              onClick={restartGame}
              size="lg"
              className="px-8 py-4 text-2xl"
              type="button"
            >
              Restart Game
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
