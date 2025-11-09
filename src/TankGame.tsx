import { useState, useEffect, useCallback } from 'react'
import './TankGame.css'

// Velikost herního pole
const GRID_WIDTH = 600
const GRID_HEIGHT = 400
const TANK_SIZE = 30
const BULLET_SIZE = 8
const ENEMY_SIZE = 30

// Pozice
type Position = { x: number; y: number }

// Směr tanku
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

// Projektil
type Bullet = {
  x: number
  y: number
  direction: Direction
}

// Nepřítel
type Enemy = {
  x: number
  y: number
  direction: Direction
}

function TankGame() {
  const [tankPos, setTankPos] = useState<Position>({ x: 300, y: 350 })
  const [tankDir, setTankDir] = useState<Direction>('UP')
  const [bullets, setBullets] = useState<Bullet[]>([])
  const [enemies, setEnemies] = useState<Enemy[]>([])
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [keys, setKeys] = useState<{ [key: string]: boolean }>({})

  // Generování nepřátel
  const generateEnemy = useCallback(() => {
    const directions: Direction[] = ['UP', 'DOWN', 'LEFT', 'RIGHT']
    const newEnemy: Enemy = {
      x: Math.random() * (GRID_WIDTH - ENEMY_SIZE),
      y: Math.random() * 100, // Nahoře
      direction: directions[Math.floor(Math.random() * directions.length)],
    }
    setEnemies((prev) => [...prev, newEnemy])
  }, [])

  // Start hry
  const startGame = () => {
    setTankPos({ x: 300, y: 350 })
    setTankDir('UP')
    setBullets([])
    setEnemies([])
    setScore(0)
    setGameOver(false)
    setIsPlaying(true)
  }

  // Ovládání klávesnicí
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys((prev) => ({ ...prev, [e.key.toLowerCase()]: true }))

      // Střelba mezerníkem
      if (e.key === ' ' && isPlaying && !gameOver) {
        e.preventDefault()
        setBullets((prev) => [
          ...prev,
          { x: tankPos.x + TANK_SIZE / 2, y: tankPos.y, direction: tankDir },
        ])
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys((prev) => ({ ...prev, [e.key.toLowerCase()]: false }))
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [isPlaying, gameOver, tankPos, tankDir])

  // Pohyb tanku
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setTankPos((prev) => {
        const newPos = { ...prev }
        let newDir = tankDir

        if (keys['w']) {
          newPos.y = Math.max(0, prev.y - 5)
          newDir = 'UP'
        }
        if (keys['s']) {
          newPos.y = Math.min(GRID_HEIGHT - TANK_SIZE, prev.y + 5)
          newDir = 'DOWN'
        }
        if (keys['a']) {
          newPos.x = Math.max(0, prev.x - 5)
          newDir = 'LEFT'
        }
        if (keys['d']) {
          newPos.x = Math.min(GRID_WIDTH - TANK_SIZE, prev.x + 5)
          newDir = 'RIGHT'
        }

        if (newDir !== tankDir) {
          setTankDir(newDir)
        }

        return newPos
      })
    }, 50)

    return () => clearInterval(interval)
  }, [isPlaying, gameOver, keys, tankDir])

  // Pohyb projektilů
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setBullets((prev) =>
        prev
          .map((bullet) => {
            const newBullet = { ...bullet }
            switch (bullet.direction) {
              case 'UP':
                newBullet.y -= 10
                break
              case 'DOWN':
                newBullet.y += 10
                break
              case 'LEFT':
                newBullet.x -= 10
                break
              case 'RIGHT':
                newBullet.x += 10
                break
            }
            return newBullet
          })
          .filter(
            (bullet) =>
              bullet.x >= 0 &&
              bullet.x <= GRID_WIDTH &&
              bullet.y >= 0 &&
              bullet.y <= GRID_HEIGHT
          )
      )
    }, 50)

    return () => clearInterval(interval)
  }, [isPlaying, gameOver])

  // Pohyb nepřátel
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setEnemies((prev) =>
        prev.map((enemy) => {
          const newEnemy = { ...enemy }
          switch (enemy.direction) {
            case 'UP':
              newEnemy.y -= 2
              break
            case 'DOWN':
              newEnemy.y += 2
              break
            case 'LEFT':
              newEnemy.x -= 2
              break
            case 'RIGHT':
              newEnemy.x += 2
              break
          }

          // Náhodná změna směru
          if (Math.random() < 0.02) {
            const directions: Direction[] = ['UP', 'DOWN', 'LEFT', 'RIGHT']
            newEnemy.direction = directions[Math.floor(Math.random() * 4)]
          }

          // Omezení v hranicích
          newEnemy.x = Math.max(0, Math.min(GRID_WIDTH - ENEMY_SIZE, newEnemy.x))
          newEnemy.y = Math.max(0, Math.min(GRID_HEIGHT - ENEMY_SIZE, newEnemy.y))

          return newEnemy
        })
      )
    }, 100)

    return () => clearInterval(interval)
  }, [isPlaying, gameOver])

  // Generování nepřátel
  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      if (enemies.length < 5) {
        generateEnemy()
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [isPlaying, gameOver, enemies.length, generateEnemy])

  // Detekce kolizí
  useEffect(() => {
    if (!isPlaying || gameOver) return

    // Kolize projektilů s nepřáteli
    bullets.forEach((bullet) => {
      enemies.forEach((enemy, enemyIndex) => {
        if (
          bullet.x >= enemy.x &&
          bullet.x <= enemy.x + ENEMY_SIZE &&
          bullet.y >= enemy.y &&
          bullet.y <= enemy.y + ENEMY_SIZE
        ) {
          // Zásah!
          setEnemies((prev) => prev.filter((_, i) => i !== enemyIndex))
          setBullets((prev) =>
            prev.filter((b) => b.x !== bullet.x || b.y !== bullet.y)
          )
          setScore((prev) => prev + 10)
        }
      })
    })

    // Kolize tanku s nepřáteli
    enemies.forEach((enemy) => {
      if (
        tankPos.x < enemy.x + ENEMY_SIZE &&
        tankPos.x + TANK_SIZE > enemy.x &&
        tankPos.y < enemy.y + ENEMY_SIZE &&
        tankPos.y + TANK_SIZE > enemy.y
      ) {
        setGameOver(true)
        setIsPlaying(false)
      }
    })
  }, [bullets, enemies, tankPos, isPlaying, gameOver])

  return (
    <div className="tank-game-container">
      <h1>Tank Hra</h1>
      <div className="tank-score">Skóre: {score}</div>

      {!isPlaying && !gameOver && (
        <div className="tank-start">
          <h2>Ovládání:</h2>
          <p>W, A, S, D - pohyb</p>
          <p>Mezerník - střelba</p>
          <button onClick={startGame} className="tank-start-button">
            Začít hru
          </button>
        </div>
      )}

      {gameOver && (
        <div className="tank-game-over">
          <h2>Konec hry!</h2>
          <p>Tvoje skóre: {score}</p>
          <button onClick={startGame} className="tank-start-button">
            Hrát znovu
          </button>
        </div>
      )}

      {isPlaying && (
        <div
          className="tank-game-board"
          style={{ width: GRID_WIDTH, height: GRID_HEIGHT }}
        >
          {/* Tank */}
          <div
            className={`tank tank-${tankDir.toLowerCase()}`}
            style={{
              left: tankPos.x,
              top: tankPos.y,
              width: TANK_SIZE,
              height: TANK_SIZE,
            }}
          />

          {/* Projektily */}
          {bullets.map((bullet, i) => (
            <div
              key={i}
              className="bullet"
              style={{
                left: bullet.x,
                top: bullet.y,
                width: BULLET_SIZE,
                height: BULLET_SIZE,
              }}
            />
          ))}

          {/* Nepřátelé */}
          {enemies.map((enemy, i) => (
            <div
              key={i}
              className="enemy"
              style={{
                left: enemy.x,
                top: enemy.y,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TankGame
