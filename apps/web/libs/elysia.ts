"use client"
import { treaty } from "@elysiajs/eden"
import type { App } from "../../ws/src/index"

export const elysiaClient = (player: { id: string; name: string }) => {
  console.log("Creating Elysia client with player:", player)
  return treaty<App>("localhost:3000", {
    headers: {
      Authorization: `Bearer ${JSON.stringify(player)}`,
    },
  })
}
