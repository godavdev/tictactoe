import Elysia from "elysia"

export const authMacro = new Elysia({
  name: "authMacro",
}).macro("auth", {
  resolve: ({ query }) => {
    const player: {
      id: string
      name: string
    } = JSON.parse(query.token)

    return {
      player,
    }
  },
})
