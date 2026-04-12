/** biome-ignore-all lint/suspicious/noArrayIndexKey: No need */
/** biome-ignore-all lint/style/noNestedTernary: No need */
import { cn } from "@/libs/utils"
import { useTicTacToeContext } from "../contexts/room-context"

export const TicTacToeBoard = () => {
  const { gameState, makeMove, playerId } = useTicTacToeContext()
  const board: string[][] =
    gameState?.board ?? new Array(3).fill(null).map(() => new Array(3).fill(""))

  return (
    <div className="@container size-[max(40vh,40vw)] lg:size-[max(25vh,25vw)]">
      <div className="grid aspect-square grid-cols-3 gap-[1cqw] rounded-md border-[1cqw] bg-border">
        {board.map((row, rowIndex) =>
          row.map((id, colIndex) => (
            <button
              className={cn(
                "flex aspect-square items-center justify-center rounded-md bg-white text-2xl text-[20cqw] leading-none transition-all",
                {
                  "hover:bg-accent":
                    gameState?.currentPlayer?.id === playerId && id == null,
                },
              )}
              key={`board-${rowIndex}-${colIndex}`}
              onClick={() =>
                makeMove({
                  row: rowIndex,
                  col: colIndex,
                })
              }
              type="button"
            >
              {id === playerId ? "X" : id ? "O" : ""}
            </button>
          )),
        )}
      </div>
    </div>
  )
}
