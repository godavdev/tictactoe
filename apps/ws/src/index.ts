import { Elysia } from "elysia"
import { ticTacToe } from "./tictactoe"

const app = new Elysia().use(ticTacToe).listen(3000)

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
)

export type App = typeof app
