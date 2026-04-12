/** biome-ignore-all lint/suspicious/noArrayIndexKey: No need */
/** biome-ignore-all lint/style/noNestedTernary: No need */
"use client"

import { useTicTacToeContext } from "../contexts/room-context"
import { TicTacToeBoard } from "./board"
import { TicTacToeHeaders } from "./headers"
import { TicTacToeWaitingScreen } from "./waiting-screen"

export const TicTacToe = () => {
  const { gameState } = useTicTacToeContext()

  if (gameState == null) {
    return null
  }

  if (gameState.status === "waiting") {
    return <TicTacToeWaitingScreen />
  }

  

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <TicTacToeHeaders />
      <TicTacToeBoard />
    </div>
  )
}
