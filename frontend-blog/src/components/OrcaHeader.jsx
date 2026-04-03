import { useState, useEffect } from 'react'

function OrcaHeader() {
  const [activeIndex, setActiveIndex] = useState(0)
  const words = ['COMMIT', 'PERSIST', 'SMILE']

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % words.length)
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      position: 'relative',
      borderRadius: '16px',
      marginBottom: '2rem',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.12)',
      animation: 'breathe 4s ease-in-out infinite'
    }}>
      <img 
        src="/src/assets/ethel-unsplash.jpg" 
        alt="Orca whale" 
        style={{
          width: '100%',
          height: '250px',
          objectFit: 'cover',
          objectPosition: 'center 40%',
          opacity: 0.75,
          display: 'block'
        }}
      />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        width: '100%',
        background: 'rgba(0,0,0,0.3)',
        padding: '1rem'
      }}>
        <h1 style={{
          color: 'rgba(255,255,255,0.7)',
          fontSize: '2rem',
          margin: 0,
          letterSpacing: '4px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          🐋 NOAH'S ARC
        </h1>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginTop: '0.5rem'
        }}>
          {words.map((word, idx) => {
            const distance = Math.abs(activeIndex - idx)
            const isNext = (activeIndex + 1) % words.length === idx
            const isPrev = (activeIndex - 1 + words.length) % words.length === idx
            
            let opacity = 0.35
            if (idx === activeIndex) opacity = 0.65
            else if (isNext || isPrev) opacity = 0.45
            
            return (
              <span
                key={idx}
                style={{
                  color: `rgba(255,255,255,${opacity})`,
                  letterSpacing: '4px',
                  fontSize: '0.8rem',
                  transition: 'color 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  fontWeight: idx === activeIndex ? '500' : '400'
                }}
              >
                {word}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default OrcaHeader
