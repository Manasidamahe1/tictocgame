import { useState, useCallback, useEffect } from 'react'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [winner, setWinner] = useState(null)
  const [isDraw, setIsDraw] = useState(false)
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 })
  const [showConfetti, setShowConfetti] = useState(false)

  const checkWinner = useCallback((newBoard) => {
    const lines = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ]
    for (let line of lines) {
      const [a, b, c] = line
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return { winner: newBoard[a], line }
      }
    }
    if (newBoard.every(cell => cell !== null)) {
      return { winner: 'draw' }
    }
    return null
  }, [])

  const handleClick = useCallback((index) => {
    if (board[index] || winner || isDraw) return
    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)
    const result = checkWinner(newBoard)
    if (result?.winner === 'draw') {
      setIsDraw(true)
      setScores(prev => ({ ...prev, draw: prev.draw + 1 }))
      setShowConfetti(true)
    } else if (result?.winner) {
      setWinner(result.winner)
      setScores(prev => ({ ...prev, [result.winner]: prev[result.winner] + 1 }))
      setShowConfetti(true)
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }, [board, currentPlayer, winner, isDraw, checkWinner])

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setIsDraw(false)
    setShowConfetti(false)
  }, [])

  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [showConfetti])

  const status = winner ? `🎉 ${winner} Wins!` : isDraw ? '🤝 Draw!' : `Turn: ${currentPlayer}`

  return (
    <div className="app">
      <div className={`confetti ${showConfetti ? 'active' : ''}`}></div>
      <h1 className="title">🎮 Tic Tac Toe Ultra</h1>
      <div className="scoreboard">
        <div className="score X">X: {scores.X}</div>
        <div className="score O">O: {scores.O}</div>
        <div className="score draw">Draw: {scores.draw}</div>
      </div>
      <div className={`status ${winner || isDraw ? 'celebration' : ''}`}>{status}</div>
      <div className="player-indicator">
        <div className={`player current-${currentPlayer.toLowerCase()}`}>{currentPlayer}'s Turn</div>
      </div>
      <div className="board">
        {board.map((cell, index) => (
          <div
            key={index}
            className={`cell ${cell || ''} ${winner ? 'winner-cell' : ''}`}
            data-index={index}
            onClick={() => handleClick(index)}
          >
            {cell}
          </div>
        ))}
      </div>
      <button className="reset-btn" onClick={resetGame}>
        🔄 New Game
      </button>
    </div>
  )
}

export default App

