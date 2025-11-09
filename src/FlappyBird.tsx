import { useState, useEffect, useCallback } from 'react'
import './FlappyBird.css'

// Konstanty hry
const GAME_WIDTH = 400
const GAME_HEIGHT = 600
const BIRD_SIZE = 30
const GRAVITY = 0.5
const JUMP_FORCE = -10
const PIPE_WIDTH = 60
const PIPE_GAP = 150
const PIPE_SPEED = 3

// Trubka
type Pipe = {
  x: number
  topHeight: number
  scored: boolean
}

function FlappyBird() {
  const [birdY, setBirdY] = useState(250)
  const [birdVelocity, setBirdVelocity] = useState(0)
  const [pipes, setPipes] = useState<Pipe[]>([])
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  // Skok ptáčka
  const jump = useCallback(() => {
    if (!gameOver && isPlaying) {
      setBirdVelocity(JUMP_FORCE)
    }
  }, [gameOver, isPlaying])

  // Start hry
  const startGame = () => {
    setBirdY(250)
    setBirdVelocity(0)
    setPipes([])
    setScore(0)
    setGameOver(false)
    setIsPlaying(true)
  }

  // Ovládání mezerníkem
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault()
        jump()
      }
    }

    const handleClick = () => {
      jump()
    }

    window.addEventListener('keydown', handleKeyPress)
    window.addEventListener('click', handleClick)

    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      window.removeEventListener('click', handleClick)
    }
  }, [jump])

  // Gravitace a pohyb ptáčka
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setBirdVelocity((v) => v + GRAVITY)
      setBirdY((y) => {
        const newY = y + birdVelocity

        // Kontrola, zda ptáček narazil do země nebo stropu
        if (newY <= 0 || newY >= GAME_HEIGHT - BIRD_SIZE) {
          setGameOver(true)
          setIsPlaying(false)
          return y
        }

        return newY
      })
    }, 20)

    return () => clearInterval(interval)
  }, [isPlaying, gameOver, birdVelocity])

  // Generování trubek
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setPipes((prev) => {
        // Přidej novou trubku, pokud je poslední dostatečně daleko
        if (prev.length === 0 || prev[prev.length - 1].x < GAME_WIDTH - 200) {
          const topHeight = Math.random() * (GAME_HEIGHT - PIPE_GAP - 100) + 50
          return [
            ...prev,
            {
              x: GAME_WIDTH,
              topHeight,
              scored: false,
            },
          ]
        }
        return prev
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [isPlaying, gameOver])

  // Pohyb trubek
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setPipes((prev) =>
        prev
          .map((pipe) => ({
            ...pipe,
            x: pipe.x - PIPE_SPEED,
          }))
          .filter((pipe) => pipe.x > -PIPE_WIDTH)
      )
    }, 20)

    return () => clearInterval(interval)
  }, [isPlaying, gameOver])

  // Detekce kolizí a počítání skóre
  useEffect(() => {
    if (!isPlaying || gameOver) return

    pipes.forEach((pipe) => {
      // Kontrola kolize
      const birdLeft = GAME_WIDTH / 2 - BIRD_SIZE / 2
      const birdRight = GAME_WIDTH / 2 + BIRD_SIZE / 2
      const birdTop = birdY
      const birdBottom = birdY + BIRD_SIZE

      const pipeLeft = pipe.x
      const pipeRight = pipe.x + PIPE_WIDTH

      // Je ptáček ve stejné x pozici jako trubka?
      if (birdRight > pipeLeft && birdLeft < pipeRight) {
        // Narazil do horní nebo dolní trubky?
        if (birdTop < pipe.topHeight || birdBottom > pipe.topHeight + PIPE_GAP) {
          setGameOver(true)
          setIsPlaying(false)
        }
      }

      // Počítání skóre - ptáček prošel trubkou
      if (!pipe.scored && pipe.x + PIPE_WIDTH < GAME_WIDTH / 2) {
        setScore((s) => s + 1)
        pipe.scored = true
      }
    })
  }, [pipes, birdY, isPlaying, gameOver])

  return (
    <div className="flappy-container">
      <h1>Flappy Bird</h1>
      <div className="flappy-score">Skóre: {score}</div>

      {!isPlaying && !gameOver && (
        <div className="flappy-start">
          <h2>Jak hrát:</h2>
          <p>Mezerník nebo Kliknutí - Skok</p>
          <p>Vyhni se trubkám!</p>
          <button onClick={startGame} className="flappy-start-button">
            Začít hru
          </button>
        </div>
      )}

      {gameOver && (
        <div className="flappy-game-over">
          <h2>Konec hry!</h2>
          <p>Tvoje skóre: {score}</p>
          <button onClick={startGame} className="flappy-start-button">
            Hrát znovu
          </button>
        </div>
      )}

      {isPlaying && (
        <div
          className="flappy-game-board"
          style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
        >
          {/* Ptáček */}
          <div
            className="bird"
            style={{
              top: birdY,
              left: GAME_WIDTH / 2 - BIRD_SIZE / 2,
              width: BIRD_SIZE,
              height: BIRD_SIZE,
            }}
          />

          {/* Trubky */}
          {pipes.map((pipe, i) => (
            <div key={i}>
              {/* Horní trubka */}
              <div
                className="pipe pipe-top"
                style={{
                  left: pipe.x,
                  width: PIPE_WIDTH,
                  height: pipe.topHeight,
                }}
              />
              {/* Dolní trubka */}
              <div
                className="pipe pipe-bottom"
                style={{
                  left: pipe.x,
                  width: PIPE_WIDTH,
                  top: pipe.topHeight + PIPE_GAP,
                  height: GAME_HEIGHT - (pipe.topHeight + PIPE_GAP),
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FlappyBird
