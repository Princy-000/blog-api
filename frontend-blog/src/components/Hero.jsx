import { useEffect, useState } from 'react'

function Hero() {
  const [displayText, setDisplayText] = useState('')
  const fullText = '"Hard work beats talent when talent fails to work hard." — Kevin Durant'
  
  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      background: 'rgba(30, 30, 40, 0.25)',
      backdropFilter: 'blur(12px)',
      borderRadius: '16px',
      padding: '2rem',
      marginBottom: '2rem',
      textAlign: 'center',
      border: '1px solid rgba(255,255,255,0.12)',
    }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💪 🔥 ✨</div>
      <p style={{ 
        fontSize: '1.3rem', 
        color: 'rgba(255,255,255,0.85)',
        fontStyle: 'italic',
        fontWeight: '500',
        lineHeight: '1.4'
      }}>
        {displayText}
        <span style={{ 
          display: 'inline-block', 
          width: '2px', 
          height: '1.3rem', 
          backgroundColor: 'rgba(255,255,255,0.7)',
          marginLeft: '4px',
          animation: 'blink 1s infinite',
          verticalAlign: 'middle'
        }} />
      </p>
      <div style={{ 
        marginTop: '1rem', 
        fontSize: '0.9rem', 
        color: 'rgba(255,255,255,0.5)',
        letterSpacing: '2px'
      }}>
        CONSISTENCY &gt; INTENSITY
      </div>
    </div>
  )
}

export default Hero
