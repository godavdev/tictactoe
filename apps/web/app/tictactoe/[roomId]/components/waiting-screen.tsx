"use client"

import { useParams } from "next/navigation"

export const TicTacToeWaitingScreen = () => {
  const params = useParams()
  const roomId = params.roomId?.toString() ?? ""
  return (
    <div className="flex w-full flex-col items-center justify-center gap-6">
      <div className="text-center font-bold text-6xl">
        Waiting for opponent...
      </div>
      <div className="text-center text-4xl text-muted-foreground">
        Share this link to invite your friend:
      </div>
      <div className="flex items-center justify-center rounded-md bg-muted px-4 py-2 font-mono text-sm">
        {`${window.location.origin}/tictactoe?join=true&roomId=${roomId}`}
      </div>
    </div>
  )
}
