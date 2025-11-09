import { useEffect, useState } from 'react'
import { database } from './firebase'
import { ref, get, set, onValue } from 'firebase/database'
import './VisitorCounter.css'

// Komponenta pro počítání návštěv
function VisitorCounter() {
  const [visitorCount, setVisitorCount] = useState<number>(0)

  useEffect(() => {
    const visitorRef = ref(database, 'visitors/count')

    // Načteme aktuální počet návštěv
    get(visitorRef)
      .then((snapshot) => {
        const currentCount = snapshot.val() || 0
        const newCount = currentCount + 1

        // Zvýšíme počet o 1
        set(visitorRef, newCount)
      })
      .catch((error) => {
        console.error('Chyba při načítání návštěv:', error)
      })

    // Sledujeme změny v reálném čase
    const unsubscribe = onValue(visitorRef, (snapshot) => {
      setVisitorCount(snapshot.val() || 0)
    })

    return () => unsubscribe()
  }, [])

  return (
    <div className="visitor-counter">
      <p>👥 Návštěv: {visitorCount}</p>
    </div>
  )
}

export default VisitorCounter
