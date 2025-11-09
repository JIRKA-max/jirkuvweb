import { useState, useEffect } from 'react'
import './TypingText.css'

// Seznam textů, které se budou střídat
const texts = [
  'Jsem Programátor aa... Jsem i Youtuber/Streamer',
  'Mrkni na moje videa a streamy!',
]

// Komponenta pro text, který se píše a maže
function TypingText() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0) // Který text právě ukazujeme
  const [displayedText, setDisplayedText] = useState('') // Text, který je vidět
  const [isReady, setIsReady] = useState(false) // Začínáme až po chvíli
  const [isFinished, setIsFinished] = useState(false) // Je poslední text dokončený?

  // Počkáme než se nadpis dokončí (cca 12 sekund - 3 nadpisy)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true)
    }, 12000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isReady || isFinished) return // Ještě nezačínáme nebo jsme hotovi

    const currentFullText = texts[currentTextIndex]

    const timeout = setTimeout(
      () => {
        // Jen přidáváme písmena, nemažeme
        if (displayedText.length < currentFullText.length) {
          setDisplayedText(currentFullText.slice(0, displayedText.length + 1))
        } else if (currentTextIndex < texts.length - 1) {
          // Přejdeme na další text (k němu se připojí)
          setTimeout(() => {
            setCurrentTextIndex(currentTextIndex + 1)
          }, 2000)
        } else {
          // Všechny texty hotové
          setIsFinished(true)
        }
      },
      100
    )

    return () => clearTimeout(timeout)
  }, [displayedText, currentTextIndex, isReady, isFinished])

  return (
    <p className="rainbow-text typing-text-animated">
      {displayedText}
      <span className="cursor">|</span>
    </p>
  )
}

export default TypingText
