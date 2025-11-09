import { useState } from 'react'
import './App.css'
import SlidePanel from './SlidePanel'
import TypingHeading from './TypingHeading'
import MusicPlayer from './MusicPlayer'
import VisitorCounter from './VisitorCounter'
import AdminPanel from './AdminPanel'
import SnakeGame from './SnakeGame'
import TankGame from './TankGame'
import FlappyBird from './FlappyBird'

function App() {
  // Zde budeme stavět tvůj web!
  const [currentPage, setCurrentPage] = useState<
    'home' | 'about' | 'projects' | 'game' | 'contact'
  >('home')
  const [selectedGame, setSelectedGame] = useState<
    'menu' | 'snake' | 'tank' | 'flappy'
  >('menu')

  return (
    <div className="app">
      {/* Panel pro změnu pozadí */}
      <SlidePanel />

      {/* Hudební přehrávač */}
      <MusicPlayer />

      {/* Počítadlo návštěv */}
      <VisitorCounter />

      {/* Admin panel */}
      <AdminPanel />

      <nav className="navbar">
        <button onClick={() => setCurrentPage('home')}>Domů</button>
        <button onClick={() => setCurrentPage('about')}>O mně</button>
        <button onClick={() => setCurrentPage('projects')}>Projekty</button>
        <button onClick={() => setCurrentPage('game')}>Hra</button>
        <button onClick={() => setCurrentPage('contact')}>Kontakt Na mě</button>
      </nav>

      {currentPage === 'home' && (
        <div className="page">
          <TypingHeading />
        </div>
      )}

      {currentPage === 'about' && (
        <div className="page">
          <h1 className="rainbow-text">O mně</h1>
          <p>Jmenuji se Jirka.</p>
          <p>Baví mě vytváření webových stránek!</p>
          <p>Také dělám videa na YouTube a streamuju.</p>
        </div>
      )}

      {currentPage === 'projects' && (
        <div className="page">
          <h1 className="rainbow-text">Moje projekty</h1>
          <p>Tady najdeš moje projekty:</p>
          <ul>
            <li>Tento web - vytvořený v Reactu a TypeScriptu</li>
            <li>Různé hry</li>
            <li>A další projekty přidám brzy!</li>
          </ul>
        </div>
      )}

      {currentPage === 'game' && (
        <div className="page">
          {selectedGame === 'menu' && (
            <div className="game-menu">
              <h1 className="rainbow-text">Vyber si hru</h1>
              <div className="game-buttons">
                <button
                  className="game-button"
                  onClick={() => setSelectedGame('snake')}
                >
                  🐍 Snake
                </button>
                <button
                  className="game-button"
                  onClick={() => setSelectedGame('tank')}
                >
                  🎮 Tank
                </button>
              </div>
              <button
                className="back-button"
                onClick={() => setCurrentPage('home')}
              >
                Zpět na hlavní stránku
              </button>
            </div>
          )}

          {selectedGame === 'snake' && (
            <>
              <button
                className="back-to-menu"
                onClick={() => setSelectedGame('menu')}
              >
                ← Zpět na menu
              </button>
              <SnakeGame />
            </>
          )}

          {selectedGame === 'tank' && (
            <>
              <button
                className="back-to-menu"
                onClick={() => setSelectedGame('menu')}
              >
                ← Zpět na menu
              </button>
              <TankGame />
            </>
          )}
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="page">
          <h1 className="rainbow-text">Kontakt</h1>
          <p>Můžeš mě najít na:</p>
          <p>YouTube: https://www.youtube.com/@Unkown_1272</p>
          <p>Twitch: https://www.twitch.tv/gamer_jirka/videos</p>
          <p>Nebo mi napiš na Email!</p>
        </div>
      )}
    </div>
  )
}

export default App
