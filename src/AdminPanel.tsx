import { useState, useEffect } from 'react'
import { database, auth } from './firebase'
import { ref, onValue } from 'firebase/database'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth'
import './AdminPanel.css'

// Typ pro statistiku pozadí
type BackgroundStat = {
  type: string
  value: string
  timestamp: number
}

// Admin panel pro zobrazení statistik
function AdminPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [visitorCount, setVisitorCount] = useState<number>(0)
  const [backgrounds, setBackgrounds] = useState<BackgroundStat[]>([])

  // Sledujeme, jestli je uživatel přihlášený
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true)
      } else {
        setIsLoggedIn(false)
      }
    })
    return () => unsubscribe()
  }, [])

  // Registrace nového uživatele
  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      setEmail('')
      setPassword('')
      setIsOpen(true)
      alert('Účet byl vytvořen!')
    } catch (error) {
      alert('Chyba při registraci: ' + (error as Error).message)
    }
  }

  // Přihlášení uživatele
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      setEmail('')
      setPassword('')
      setIsOpen(true)
    } catch (error) {
      alert('Špatný email nebo heslo!')
    }
  }

  // Odhlášení uživatele
  const handleLogout = async () => {
    try {
      await signOut(auth)
      setIsOpen(false)
    } catch (error) {
      alert('Chyba při odhlášení')
    }
  }

  useEffect(() => {
    if (!isOpen) return // Načítáme jen když je panel otevřený

    // Načteme počet návštěv
    const visitorRef = ref(database, 'visitors/count')
    const unsubscribeVisitors = onValue(visitorRef, (snapshot) => {
      setVisitorCount(snapshot.val() || 0)
    })

    // Načteme statistiky pozadí
    const backgroundsRef = ref(database, 'backgrounds')
    const unsubscribeBackgrounds = onValue(backgroundsRef, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const bgArray: BackgroundStat[] = Object.values(data)
        setBackgrounds(bgArray)
      }
    })

    return () => {
      unsubscribeVisitors()
      unsubscribeBackgrounds()
    }
  }, [isOpen])

  // Spočítáme nejoblíbenější pozadí
  const getMostPopular = () => {
    const counts: { [key: string]: number } = {}
    backgrounds.forEach((bg) => {
      const key = `${bg.type}: ${bg.value}`
      counts[key] = (counts[key] || 0) + 1
    })
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
    return sorted[0] ? sorted[0] : null
  }

  const mostPopular = getMostPopular()

  return (
    <>
      <button className="admin-button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Zavřít' : 'Admin Panel'}
      </button>

      {!isLoggedIn && (
        <button
          className="admin-button"
          style={{ top: '70px', right: '170px', backgroundColor: '#2ecc71' }}
          onClick={() => setIsOpen(true)}
        >
          Register
        </button>
      )}

      {isOpen && !isLoggedIn && (
        <div className="admin-panel">
          <h2>Přihlášení / Registrace</h2>
          <div className="stat-box">
            <h3>Email:</h3>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tvuj@email.cz"
              className="password-input"
            />
            <h3>Heslo:</h3>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Heslo..."
              className="password-input"
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleLogin} className="login-button">
                Přihlásit se
              </button>
              <button onClick={handleRegister} className="login-button" style={{ backgroundColor: '#2ecc71' }}>
                Zaregistrovat se
              </button>
            </div>
          </div>
        </div>
      )}

      {isOpen && isLoggedIn && (
        <div className="admin-panel">
          <h2>Admin Panel</h2>
          <button onClick={handleLogout} className="logout-button">
            Odhlásit se
          </button>

          <div className="stat-box">
            <h3>Počet návštěv:</h3>
            <p className="big-number">{visitorCount}</p>
          </div>

          <div className="stat-box">
            <h3>Celkem změn pozadí:</h3>
            <p className="big-number">{backgrounds.length}</p>
          </div>

          {mostPopular && (
            <div className="stat-box">
              <h3>Nejoblíbenější pozadí:</h3>
              <p>
                {mostPopular[0]} ({mostPopular[1]}x)
              </p>
            </div>
          )}

          <div className="stat-box">
            <h3>Poslední změny pozadí:</h3>
            <ul>
              {backgrounds.slice(-5).reverse().map((bg, index) => (
                <li key={index}>
                  {bg.type === 'color' ? 'Barva' : 'Obrázek'}: {bg.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  )
}

export default AdminPanel
