"use client"

import { useSearchParams } from "next/navigation"
import { CreateRoomForm } from "./create-room-form"
import { JoinRoomForm } from "./join-room-form"

export const RoomForm = () => {
  const searchParams = useSearchParams()
  const join = searchParams.get("join") === "true"
  if (join) {
    return <JoinRoomForm />
  }
  return <CreateRoomForm />
}
