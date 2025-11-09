import { useState, useEffect } from 'react'
import './TypingText.css'

// Seznam nadpisů, které se budou střídat
const headings = ['Čauky Lidičky Tady Jirka :P', 'Ahoj! Jsem Jirka!', 'Vítej na mém webu!']

// Komponenta pro nadpis, který se píše a maže
function TypingHeading() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  useEffect(() => {
    if (isFinished) return // Už jsme hotovi

    const currentFullText = headings[currentTextIndex]
    const isLastHeading = currentTextIndex === headings.length - 1

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Přidáváme písmena
          if (displayedText.length < currentFullText.length) {
            setDisplayedText(currentFullText.slice(0, displayedText.length + 1))
          } else {
            // Text je celý napsaný
            if (isLastHeading) {
              // Poslední nadpis - necháme ho a skončíme
              setIsFinished(true)
            } else {
              // Ostatní nadpisy - počkáme a začneme mazat
              setTimeout(() => setIsDeleting(true), 2000)
            }
          }
        } else {
          // Mažeme písmena
          if (displayedText.length > 0) {
            setDisplayedText(currentFullText.slice(0, displayedText.length - 1))
          } else {
            // Text je smazaný, přejdeme na další
            setIsDeleting(false)
            setCurrentTextIndex((currentTextIndex + 1) % headings.length)
          }
        }
      },
      isDeleting ? 50 : 100
    )

    return () => clearTimeout(timeout)
  }, [displayedText, isDeleting, currentTextIndex, isFinished])

  return (
    <h1 className="rainbow-text typing-text-animated">
      {displayedText}
      <span className="cursor">|</span>
    </h1>
  )
}

export default TypingHeading
