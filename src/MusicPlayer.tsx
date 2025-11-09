import { useState } from 'react'
import './MusicPlayer.css'

// Komponenta pro přehrávání hudby z YouTube
function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false) // Je přehrávač otevřený?

  return (
    <>
      {/* Tlačítko pro otevření/zavření přehrávače */}
      <button className="music-button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '🔇 Zavřít hudbu' : '🎵 Pustit hudbu'}
      </button>

      {/* YouTube přehrávač */}
      {isOpen && (
        <div className="music-player">
          <h3>Linkin Park - Numb</h3>
          <iframe
            width="300"
            height="200"
            src="https://www.youtube.com/embed/kXYiU_JCYtU?autoplay=1&loop=1&playlist=kXYiU_JCYtU"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </>
  )
}

export default MusicPlayer
