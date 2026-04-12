/** biome-ignore-all lint/style/noNestedTernary: <explanation> */
import { useTicTacToeContext } from "../contexts/room-context"

export const TicTacToeHeaders = () => {
  const { gameState, playerId } = useTicTacToeContext()
  const isCurrentPlayer = gameState?.currentPlayer?.id === playerId
  const otherPlayer = gameState?.players.find((p) => p.id !== playerId)
  return (
    <div className="flex flex-col items-center gap-3">
      {gameState?.status === "playing" && isCurrentPlayer && (
        <h1 className="text-center font-bold text-4xl">Your turn</h1>
      )}
      {gameState?.status === "playing" && !isCurrentPlayer && (
        <h1 className="text-center font-bold text-4xl">
          {otherPlayer?.name}'s turn
        </h1>
      )}
      {gameState?.status === "finished" ? (
        <h1 className="text-center font-bold text-4xl">
          {isCurrentPlayer && gameState.currentPlayer !== null
            ? "You win!"
            : gameState.currentPlayer === null
              ? "It's a draw!"
              : "You lose!"}
        </h1>
      ) : null}
    </div>
  )
}
