import { TicTacToe } from "./components/tic-tac-toe"
import { TicTacToeProvider } from "./contexts/room-context"

const TicTacToeRoomId = () => {
  return (
    <TicTacToeProvider>
      <div className="flex h-screen w-full items-center justify-center font-jersey">
        <TicTacToe />
      </div>
    </TicTacToeProvider>
  )
}

export default TicTacToeRoomId
