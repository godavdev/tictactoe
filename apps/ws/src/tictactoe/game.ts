import type { GameStatus, Player } from "./types"

export class TicTacToe {
  private board: string[][]
  private currentPlayer: Player | null
  private players: Player[]
  private status: GameStatus

  constructor() {
    this.board = new Array(3).fill(null).map(() => new Array(3).fill(""))
    this.currentPlayer = null
    this.players = []
    this.status = "waiting"
  }

  private clearBoard() {
    this.board = new Array(3).fill(null).map(() => new Array(3).fill(""))
  }

  private isGameFull() {
    return this.players.length === 2
  }

  private ensureGameIsFull() {
    if (this.players.length < 2) {
      throw new Error("Game is not full")
    }
  }

  private getRandomPlayer(): Player {
    const randomIndex = Math.floor(Math.random() * this.players.length)
    return this.players[randomIndex]
  }

  private ensureCellIsEmpty({ col, row }: { row: number; col: number }) {
    if (this.board[row][col] !== "") {
      throw new Error("Cell is not empty")
    }
  }

  private ensurePlayerTurn({ playerId }: { playerId: string }) {
    if (this.currentPlayer?.id !== playerId) {
      throw new Error("It's not your turn")
    }
  }

  private ensureGameIsPlaying() {
    if (this.status !== "playing") {
      throw new Error("Game is not in playing state")
    }
  }

  private ensureGameIsNotFull() {
    if (this.players.length >= 2) {
      throw new Error("Game is full")
    }
  }

  private alternatePlayer() {
    if (this.currentPlayer) {
      this.currentPlayer =
        this.players.find((p) => p.id !== this.currentPlayer?.id) || null
    }
  }

  private isWin() {
    // Check rows, columns, and diagonals for a win
    const lines = [
      // Rows
      [
        this.board[0][0],
        this.board[0][1],
        this.board[0][2],
      ],
      [
        this.board[1][0],
        this.board[1][1],
        this.board[1][2],
      ],
      [
        this.board[2][0],
        this.board[2][1],
        this.board[2][2],
      ],
      // Columns
      [
        this.board[0][0],
        this.board[1][0],
        this.board[2][0],
      ],
      [
        this.board[0][1],
        this.board[1][1],
        this.board[2][1],
      ],
      [
        this.board[0][2],
        this.board[1][2],
        this.board[2][2],
      ],
      // Diagonals
      [
        this.board[0][0],
        this.board[1][1],
        this.board[2][2],
      ],
      [
        this.board[0][2],
        this.board[1][1],
        this.board[2][0],
      ],
    ]

    for (const line of lines) {
      if (line[0] && line[0] === line[1] && line[0] === line[2]) {
        return true
      }
    }
    return false
  }

  private isDraw() {
    return this.board.every((row) => row.every((cell) => cell !== ""))
  }

  private validateMove({
    row,
    col,
    playerId,
  }: {
    playerId: string
    row: number
    col: number
  }) {
    this.ensureGameIsPlaying()
    this.ensurePlayerTurn({
      playerId,
    })
    this.ensureCellIsEmpty({
      row,
      col,
    })
  }

  private startGame() {
    this.ensureGameIsFull()
    this.clearBoard()
    this.currentPlayer = this.getRandomPlayer()
    this.status = "playing"
  }

  restartGame() {
    this.startGame()
  }

  addPlayer(player: Player) {
    this.ensureGameIsNotFull()

    this.players.push(player)
    if (this.isGameFull()) {
      this.startGame()
    }
  }

  removePlayer(playerId: string) {
    this.players = this.players.filter((p) => p.id !== playerId)
    if (!this.isGameFull()) {
      this.clearBoard()
      this.currentPlayer = null
      this.status = "waiting"
    }
  }

  makeMove({
    playerId,
    row,
    col,
  }: {
    playerId: string
    row: number
    col: number
  }) {
    this.validateMove({
      playerId,
      row,
      col,
    })
    this.board[row][col] = playerId

    if (this.isWin()) {
      this.status = "finished"
      return
    }
    if (this.isDraw()) {
      this.status = "finished"
      this.currentPlayer = null
      return
    }
    this.alternatePlayer()
  }

  getState() {
    return {
      board: this.board,
      currentPlayer: this.currentPlayer,
      players: this.players,
      status: this.status,
    } as const
  }
}
