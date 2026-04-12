"use client"
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react"

interface Player {
  id: string
  name: string
}

interface ContextValue {
  player: Player | null
  setName: (name: string) => void
}

const Context = createContext<ContextValue | undefined>(undefined)

export const usePlayerContext = () => {
  const ctx = useContext(Context)
  if (!ctx) {
    throw new Error("usePlayerContext must be used within a PlayerProvider")
  }
  return ctx
}

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [player, setPlayer] = useState<Player | null>(null)

  useEffect(() => {
    const storedPlayerId = localStorage.getItem("playerId")

    if (storedPlayerId) {
      setPlayer({
        id: storedPlayerId,
        name: "Anon",
      })
    } else {
      const newPlayerId = crypto.randomUUID()
      localStorage.setItem("playerId", newPlayerId)
      setPlayer({
        id: newPlayerId,
        name: "Anon",
      })
    }
  }, [])

  const setName = (name: string) => {
    if (!player) {
      return
    }
    setPlayer({
      ...player,
      name,
    })
  }

  return (
    <Context.Provider
      value={{
        player,
        setName,
      }}
    >
      {children}
    </Context.Provider>
  )
}
