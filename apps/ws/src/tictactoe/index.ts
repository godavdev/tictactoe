import Elysia, { t } from "elysia"
import { authMacro } from "../auth/macros"
import { TicTacToe } from "./game"

const moveBody = t.Object({
  type: t.Literal("move"),
  payload: t.Object({
    row: t.Number(),
    col: t.Number(),
  }),
})

const restartBody = t.Object({
  type: t.Literal("restart"),
})

const body = t.Union([
  moveBody,
  restartBody,
])

const params = t.Object({
  roomId: t.String(),
})

const gameStateResponse = t.Object({
  type: t.Literal("gameState"),
  board: t.Array(t.Array(t.String())),
  currentPlayer: t.Nullable(
    t.Object({
      id: t.String(),
      name: t.String(),
    }),
  ),
  players: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
    }),
  ),
  status: t.Union([
    t.Literal("waiting"),
    t.Literal("playing"),
    t.Literal("finished"),
  ]),
})

const response = t.Union([
  gameStateResponse,
])

const query = t.Object({
  token: t.String(),
})

export const ticTacToe = new Elysia({
  prefix: "/tictactoe",
})

  .use(authMacro)
  .decorate("rooms", new Map<string, TicTacToe>())
  .ws(":roomId", {
    auth: true,
    params,
    body,
    response,
    query,
    open: ({
      data: {
        params: { roomId },
        player,
        rooms,
      },
      subscribe,
      publish,
      send,
    }) => {
      subscribe(roomId)
      let room = rooms.get(roomId)
      console.log(
        `Player ${player.id} is trying to join room ${roomId} with name ${player.name}`,
      )
      console.log("Current rooms", Array.from(rooms.keys()))
      if (room?.getState().players.find((p) => p.id !== player.id)) {
        room.addPlayer({
          id: player.id,
          name: player.name,
        })
      } else {
        rooms.set(roomId, new TicTacToe())
        room = rooms.get(roomId)
        if (!room) {
          throw new Error("Failed to create game room")
        }
        room.addPlayer({
          id: player.id,
          name: player.name,
        })
      }

      console.log("Sending game state to players")
      const state = {
        ...room.getState(),
        type: "gameState" as const,
      }
      publish(roomId, state)
      send(state)
    },
    close: ({
      data: {
        params: { roomId },
        rooms,
        player,
      },
    }) => {
      console.log(`Player ${player.id} disconnected from room ${roomId}`)
      const room = rooms.get(roomId)
      if (!room) {
        return
      }
      room.removePlayer(player.id)
      if (room.getState().players.length === 0) {
        rooms.delete(roomId)
      }
    },
    message: (
      {
        data: {
          params: { roomId },
          rooms,
          player,
        },
        send,
        publish,
      },
      message,
    ) => {
      const room = rooms.get(roomId)
      switch (message.type) {
        case "move": {
          if (!room) {
            throw new Error("Game room not found")
          }
          room.makeMove({
            playerId: player.id,
            row: message.payload.row,
            col: message.payload.col,
          })

          console.log("Sending game state to players")

          const state = {
            ...room.getState(),
            type: "gameState" as const,
          }
          publish(roomId, state)
          send(state)
          break
        }
        case "restart": {
          if (!room) {
            throw new Error("Game room not found")
          }
          room.restartGame()

          console.log("Sending game state to players")
          const state = {
            ...room.getState(),
            type: "gameState" as const,
          }
          publish(roomId, state)
          send(state)
          break
        }
        default:
          break
      }
    },
  })
