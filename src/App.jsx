import { useState } from "react"

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setturn] = useState(true)
  const [winner, setWinner] = useState(null)
  const [cells, setcells] = useState([])

  const winChance = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]

  const checkWinner = (current) => {
    for (let pattern of winChance) {
      const [a, b, c] = pattern

      if ( current[a] && current[a] === current[b] && current[a] === current[c]) {
        return {
          winner: current[a],
          pattern
        }
      }
    }

    return null
  }

  const handleClick = (i) => {
    if (board[i] || winner) return

    const newBoard = [...board]

    newBoard[i] = turn ? "X" : "O"

    setBoard(newBoard)

    const result = checkWinner(newBoard)

    if (result) {
      setWinner(result.winner)
      setcells(result.pattern)
    } else {
      setturn(!turn)
    }
  }

  const isDraw = !winner && board.every((cell) => cell !== null)

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setturn(true)
    setWinner(null)
    setcells([])
  }

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
      <div className="bg-zinc-800 p-8 rounded-2xl shadow-2xl text-center">
        <h1 className="text-4xl font-bold text-white mb-6">
          Tic Tac Toe Game
        </h1>

        <div className="mb-6">
          { winner ? (
              <p className="text-2xl font-semibold text-green-400">
                Winner: {winner}
              </p>
          ) : isDraw ? (
             <p className="text-2xl font-semibold text-yellow-400">
               Match Draw
             </p>
            ) : (
            <p className="text-2xl font-semibold text-white">
                  Turn: {turn ? "X" : "O"}
            </p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {board.map((cell, index) => {
            const WinningCell = cells.includes(index)

            return (
              <button
                key={index}
                onClick={() => handleClick(index)}
                className={`w-24 h-24 rounded-xl text-4xl font-bold transition-all duration-300
                  ${WinningCell ? "bg-green-500 text-black scale-110" : "bg-zinc-700 hover:bg-zinc-600 text-white"}`
                }
              >
                {cell}
              </button>
            )
          })}
        </div>

        <button
          onClick={resetGame}
          className="mt-6 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-all duration-200"
        >
          Reset Game
        </button>
      </div>
    </div>
  )
}