import { useState, useEffect, useCallback } from 'react'
import './SnakeGame.css'

// Velikost herního pole
const GRID_SIZE = 20
const CELL_SIZE = 20

// Směry pohybu
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

// Pozice na hracím poli
type Position = { x: number; y: number }

// Hra Snake
function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }])
  const [food, setFood] = useState<Position>({ x: 15, y: 15 })
  const [direction, setDirection] = useState<Direction>('RIGHT')
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  // Vytvoří nové jídlo na náhodné pozici
  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
    setFood(newFood)
  }, [])

  // Restart hry
  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }])
    setDirection('RIGHT')
    setGameOver(false)
    setScore(0)
    setIsPlaying(true)
    generateFood()
  }

  // Pohyb hada
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0]
        let newHead: Position

        // Vypočítáme novou pozici hlavy podle směru
        switch (direction) {
          case 'UP':
            newHead = { x: head.x, y: head.y - 1 }
            break
          case 'DOWN':
            newHead = { x: head.x, y: head.y + 1 }
            break
          case 'LEFT':
            newHead = { x: head.x - 1, y: head.y }
            break
          case 'RIGHT':
            newHead = { x: head.x + 1, y: head.y }
            break
        }

        // Kontrola kolize se zdí
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true)
          setIsPlaying(false)
          return prevSnake
        }

        // Kontrola kolize se sebou
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true)
          setIsPlaying(false)
          return prevSnake
        }

        const newSnake = [newHead, ...prevSnake]

        // Kontrola, jestli had snědl jídlo
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10)
          generateFood()
          return newSnake // Had roste
        }

        // Had se pohne (odkrojíme poslední segment)
        newSnake.pop()
        return newSnake
      })
    }

    const gameInterval = setInterval(moveSnake, 150)
    return () => clearInterval(gameInterval)
  }, [direction, food, gameOver, generateFood, isPlaying])

  // Ovládání šipkami
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isPlaying) return

      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP')
          break
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN')
          break
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT')
          break
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT')
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [direction, isPlaying])

  return (
    <div className="snake-game">
      <h2>Snake Hra</h2>
      <div className="score">Skóre: {score}</div>

      {!isPlaying && !gameOver && (
        <button className="start-button" onClick={resetGame}>
          Začít hrát
        </button>
      )}

      {gameOver && (
        <div className="game-over">
          <h3>Konec hry!</h3>
          <p>Tvoje skóre: {score}</p>
          <button onClick={resetGame}>Hrát znovu</button>
        </div>
      )}

      <div
        className="game-board"
        style={{
          width: GRID_SIZE * CELL_SIZE,
          height: GRID_SIZE * CELL_SIZE,
        }}
      >
        {/* Vykreslíme hada */}
        {snake.map((segment, index) => (
          <div
            key={index}
            className="snake-segment"
            style={{
              left: segment.x * CELL_SIZE,
              top: segment.y * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
            }}
          />
        ))}

        {/* Vykreslíme jídlo */}
        <div
          className="food"
          style={{
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
          }}
        />
      </div>

      <div className="controls">
        <p>Ovládání: Použij šipky na klávesnici</p>
      </div>
    </div>
  )
}

export default SnakeGame
