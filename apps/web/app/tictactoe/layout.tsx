import type { ReactNode } from "react"
import { PlayerProvider } from "./contexts/player-context"

const TicTacToeLayout = ({ children }: { children: ReactNode }) => {
  return <PlayerProvider>{children}</PlayerProvider>
}

export default TicTacToeLayout
