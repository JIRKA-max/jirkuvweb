import { useState } from 'react'
import './SlidePanel.css'
import { database } from './firebase'
import { ref, push } from 'firebase/database'

// Komponenta pro slide panel, co přijíždí shora
function SlidePanel() {
  const [isOpen, setIsOpen] = useState(false) // Je panel otevřený?

  // Uložíme statistiku do Firebase
  const saveBackgroundStats = (type: string, value: string) => {
    const statsRef = ref(database, 'backgrounds')
    push(statsRef, {
      type: type, // 'color' nebo 'image'
      value: value,
      timestamp: Date.now(),
    }).catch((error) => {
      console.error('Chyba při ukládání statistik:', error)
    })
  }

  // Změníme barvu pozadí celé stránky
  const changeBackground = (color: string) => {
    document.body.style.backgroundColor = color
    document.body.style.backgroundImage = 'none' // Odstraníme fotku, pokud tam je
    saveBackgroundStats('color', color) // Uložíme statistiku
  }

  // Nahrání vlastní fotky jako pozadí
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string
        document.body.style.backgroundImage = `url(${imageUrl})`
        document.body.style.backgroundSize = 'cover' // Fotka pokryje celou stránku
        document.body.style.backgroundPosition = 'center' // Vystředí se
        saveBackgroundStats('image', file.name) // Uložíme statistiku
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <>
      {/* Tlačítko pro otevření/zavření panelu */}
      <button className="open-button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Zavřít' : 'Změnit pozadí'}
      </button>

      {/* Panel co přijíždí shora */}
      <div className={`slide-panel ${isOpen ? 'open' : ''}`}>
        <h2>Vyber si pozadí:</h2>

        {/* Tlačítko pro nahrání vlastní fotky */}
        <div className="upload-section">
          <label htmlFor="image-upload" className="upload-btn">
            Nahrát vlastní fotku
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
        </div>

        <h3>Nebo vyber barvu:</h3>

        <div className="color-options">
          <button
            className="color-btn"
            style={{ backgroundColor: '#ffffff' }}
            onClick={() => changeBackground('#ffffff')}
          >
            Bílá
          </button>

          <button
            className="color-btn"
            style={{ backgroundColor: '#87CEEB' }}
            onClick={() => changeBackground('#87CEEB')}
          >
            Modrá
          </button>

          <button
            className="color-btn"
            style={{ backgroundColor: '#90EE90' }}
            onClick={() => changeBackground('#90EE90')}
          >
            Zelená
          </button>

          <button
            className="color-btn"
            style={{ backgroundColor: '#FFB6C1' }}
            onClick={() => changeBackground('#FFB6C1')}
          >
            Růžová
          </button>

          <button
            className="color-btn"
            style={{ backgroundColor: '#FFD700' }}
            onClick={() => changeBackground('#FFD700')}
          >
            Žlutá
          </button>
        </div>
      </div>
    </>
  )
}

export default SlidePanel
