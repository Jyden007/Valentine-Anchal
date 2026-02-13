import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

// Heart Component for floating hearts
const FloatingHeart = ({ delay, left, size = 24 }: { delay: number; left: string; size?: number }) => (
  <div
    className="absolute animate-float-up pointer-events-none"
    style={{
      left,
      animationDelay: `${delay}s`,
      animationDuration: `${8 + Math.random() * 4}s`,
    }}
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#ffb7c5"
      className="opacity-60"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  </div>
)

// Heart Explosion Component
const HeartExplosion = ({ x, y, onComplete }: { x: number; y: number; onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1000)
    return () => clearTimeout(timer)
  }, [onComplete])

  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    angle: (i / 20) * 360,
    distance: 50 + Math.random() * 100,
    size: 16 + Math.random() * 24,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-50" style={{ left: x - 200, top: y - 200 }}>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute heart-particle"
          style={{
            left: 200,
            top: 200,
            transform: `rotate(${heart.angle}deg)`,
          }}
        >
          <div
            style={{
              transform: `translateX(${heart.distance}px)`,
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill="#ff8da1">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
}

// Main App Component
function App() {
  const [currentView, setCurrentView] = useState<'question' | 'convincer' | 'emotional' | 'success'>('question')
  const [noCount, setNoCount] = useState(0)
  const [showExplosion, setShowExplosion] = useState(false)
  const [explosionPos, setExplosionPos] = useState({ x: 0, y: 0 })
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const noButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Generate floating hearts
  const floatingHearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: Math.random() * 8,
    left: `${Math.random() * 100}%`,
    size: 16 + Math.random() * 24,
  }))

  // Handle Yes click
  const handleYesClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setExplosionPos({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
    setShowExplosion(true)
    setTimeout(() => {
      setCurrentView('success')
      setShowExplosion(false)
    }, 800)
  }

  // Handle No click - move to convincing page or emotional page
  const handleNoClick = () => {
    setNoCount((prev) => prev + 1)
    if (currentView === 'convincer') {
      setCurrentView('emotional')
    } else {
      setCurrentView('convincer')
    }
  }

  // Handle going back from emotional to convincer
  const handleGoBack = () => {
    setCurrentView('convincer')
  }

  // Make No button run away from cursor
  const handleNoMouseEnter = useCallback(() => {
    if (noCount >= 2 && containerRef.current && noButtonRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect()
      const buttonRect = noButtonRef.current.getBoundingClientRect()
      
      const maxX = containerRect.width - buttonRect.width - 40
      const maxY = containerRect.height - buttonRect.height - 40
      
      const newX = Math.random() * maxX - maxX / 2
      const newY = Math.random() * maxY - maxY / 2
      
      setNoButtonPosition({ x: newX, y: newY })
    }
  }, [noCount])

  // Reset No button position when view changes
  useEffect(() => {
    setNoButtonPosition({ x: 0, y: 0 })
  }, [currentView])

  // Question View
  const QuestionView = () => (
    <div className="min-h-screen valentine-gradient flex flex-col items-center justify-center relative px-4">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingHearts.map((heart) => (
          <FloatingHeart key={heart.id} delay={heart.delay} left={heart.left} size={heart.size} />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Heart Icon */}
        <div className="mb-8 animate-bounce-in">
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="#e06c85"
            className="mx-auto animate-pulse-heart"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* Question */}
        <h1 className="font-display text-4xl md:text-6xl font-bold text-pink-deep mb-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Will you be my
        </h1>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-pink-dark mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          Valentine? 💕
        </h1>

        {/* Buttons */}
        <div ref={containerRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center relative">
          {/* Yes Button */}
          <button
            onClick={handleYesClick}
            className="btn-yes text-white font-semibold text-xl px-12 py-4 rounded-full animate-slide-up animate-glow"
            style={{ animationDelay: '0.6s' }}
          >
            Yes! 💖
          </button>

          {/* No Button */}
          <button
            ref={noButtonRef}
            onClick={handleNoClick}
            onMouseEnter={handleNoMouseEnter}
            className="btn-no text-white font-semibold text-xl px-12 py-4 rounded-full animate-slide-up"
            style={{
              animationDelay: '0.7s',
              transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
              transition: noCount >= 2 ? 'transform 0.3s ease-out' : 'none',
            }}
          >
            No 😢
          </button>
        </div>

        {/* Subtle hint */}
        <p className="mt-8 text-pink-deep/60 text-sm animate-fade-in" style={{ animationDelay: '1s' }}>
          Pssst... the Yes button is looking very clickable! ✨
        </p>
      </div>

      {/* Heart Explosion Effect */}
      {showExplosion && (
        <HeartExplosion
          x={explosionPos.x}
          y={explosionPos.y}
          onComplete={() => setShowExplosion(false)}
        />
      )}
    </div>
  )

  // Convincer View
  const ConvincerView = () => {
    const reasons = [
      "We make the best team 🤝",
      "You always make me laugh 😄",
      "You're incredibly kind 💝",
      "We have the best conversations 💬",
      "You make every day special ✨",
    ]

    const images = [
      { src: '/couple-walking.jpg', alt: 'Couple walking', rotation: -8 },
      { src: '/couple-laughing.jpg', alt: 'Couple laughing', rotation: 5 },
      { src: '/couple-coffee.jpg', alt: 'Couple with coffee', rotation: -5 },
      { src: '/couple-beach.jpg', alt: 'Couple at beach', rotation: 8 },
      { src: '/couple-dog.jpg', alt: 'Couple with dog', rotation: -3 },
    ]

    return (
      <div className="min-h-screen valentine-gradient py-12 px-4">
        {/* Floating Hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingHearts.slice(0, 8).map((heart) => (
            <FloatingHeart key={heart.id} delay={heart.delay} left={heart.left} size={heart.size} />
          ))}
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-pink-deep mb-4">
              Think about it... 🤔
            </h2>
            <p className="text-lg md:text-xl text-pink-dark/80">
              We would have so much fun together!
            </p>
          </div>

          {/* Photo Gallery */}
          <div className="mb-16">
            <h3 className="font-display text-2xl font-semibold text-pink-deep text-center mb-8">
              Imagine us like this... 💭
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {images.map((img, index) => (
                <div
                  key={index}
                  className="gallery-image overflow-hidden"
                  style={{
                    transform: `rotate(${img.rotation}deg)`,
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-48 md:h-64 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Reasons Cards */}
          <div className="mb-16">
            <h3 className="font-display text-2xl font-semibold text-pink-deep text-center mb-8">
              Reasons why you'd be the perfect Valentine:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="reason-card p-6 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <p className="text-lg text-gray-700 font-medium">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-pink-lg">
            <h3 className="font-display text-2xl md:text-4xl font-bold text-pink-deep mb-6">
              So... what do you say? 🥺
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              {noCount >= 2 
                ? "Okay, the No button is getting shy... but I know you want to say Yes! 💕" 
                : "Give love a chance! 💘"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleYesClick}
                className="btn-yes text-white font-bold text-xl px-10 py-4 rounded-full animate-glow animate-bounce-in"
              >
                YES! I will! 💖
              </button>
              <button
                onClick={handleNoClick}
                className="btn-no text-white font-semibold text-lg px-8 py-4 rounded-full"
              >
                Still No... 😔
              </button>
            </div>
          </div>
        </div>

        {/* Heart Explosion */}
        {showExplosion && (
          <HeartExplosion
            x={explosionPos.x}
            y={explosionPos.y}
            onComplete={() => setShowExplosion(false)}
          />
        )}
      </div>
    )
  }

  // Emotional View - The Heartfelt Plea
  const EmotionalView = () => {
    const messages = [
      { text: "Every moment without you feels incomplete...", emoji: "💔" },
      { text: "You're the first thing I think of every morning", emoji: "☀️" },
      { text: "And the last thing on my mind every night", emoji: "🌙" },
      { text: "My heart skips a beat every time I see you", emoji: "💓" },
      { text: "I've been waiting for this moment...", emoji: "⏰" },
      { text: "To tell you how much you mean to me", emoji: "💌" },
    ]

    return (
      <div className="min-h-screen valentine-gradient flex flex-col items-center justify-center relative px-4 py-12">
        {/* Floating Hearts - More intense */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingHearts.map((heart) => (
            <FloatingHeart key={heart.id} delay={heart.delay} left={heart.left} size={heart.size} />
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          {/* Sad/Broken Heart Animation */}
          <div className="mb-8 animate-bounce-in">
            <div className="relative inline-block">
              <svg
                width="100"
                height="100"
                viewBox="0 0 24 24"
                fill="#e06c85"
                className="mx-auto animate-pulse-heart"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              {/* Tear drops */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                <span className="text-3xl animate-bounce">💧</span>
              </div>
            </div>
          </div>

          {/* Main Emotional Message */}
          <h1 className="font-display text-3xl md:text-5xl font-bold text-pink-deep mb-6 animate-slide-up">
            Do you really want to say NO? 😢
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Before you break my heart, please hear me out...
          </p>

          {/* Emotional Messages Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {messages.map((message, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-pink animate-slide-up hover:scale-105 transition-transform"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <p className="text-lg text-gray-700 font-medium">
                  {message.emoji} {message.text}
                </p>
              </div>
            ))}
          </div>

          {/* The Big Question */}
          <div className="bg-gradient-to-r from-pink-primary/30 to-pink-light/30 rounded-3xl p-8 md:p-10 mb-10 animate-slide-up" style={{ animationDelay: '1s' }}>
            <p className="font-display text-2xl md:text-3xl font-bold text-pink-deep mb-4">
              💕 I really want YOU to be my Valentine 💕
            </p>
            <p className="text-lg text-gray-600 italic">
              "Life is too short to miss chances at love. And you... you're worth every chance."
            </p>
          </div>

          {/* Final Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up" style={{ animationDelay: '1.2s' }}>
            <button
              onClick={handleYesClick}
              className="btn-yes text-white font-bold text-2xl px-14 py-5 rounded-full animate-glow animate-pulse-heart"
            >
              YES! I will! 💖💕
            </button>
            <button
              onClick={handleGoBack}
              className="text-pink-deep/70 hover:text-pink-deep font-medium text-lg underline transition-colors"
            >
              Let me think again...
            </button>
          </div>

          {/* Cute Pleading Message */}
          <p className="mt-10 text-pink-dark/80 text-lg animate-fade-in" style={{ animationDelay: '1.5s' }}>
            My heart is in your hands... 💝
          </p>
        </div>

        {/* Heart Explosion */}
        {showExplosion && (
          <HeartExplosion
            x={explosionPos.x}
            y={explosionPos.y}
            onComplete={() => setShowExplosion(false)}
          />
        )}
      </div>
    )
  }

  // Success View
  const SuccessView = () => {
    const [showConfetti, setShowConfetti] = useState(false)

    useEffect(() => {
      setShowConfetti(true)
    }, [])

    const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
      color: ['#ffb7c5', '#ff8da1', '#e06c85', '#ffd1dc'][Math.floor(Math.random() * 4)],
    }))

    return (
      <div className="min-h-screen valentine-gradient flex flex-col items-center justify-center relative px-4 overflow-hidden">
        {/* Confetti */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {confettiPieces.map((piece) => (
              <div
                key={piece.id}
                className="absolute animate-float-up"
                style={{
                  left: piece.left,
                  animationDelay: `${piece.delay}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: piece.color }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Floating Hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingHearts.map((heart) => (
            <FloatingHeart key={heart.id} delay={heart.delay} left={heart.left} size={heart.size} />
          ))}
        </div>

        {/* Success Content */}
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          {/* Big Heart */}
          <div className="mb-8 animate-bounce-in">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="#e06c85"
              className="mx-auto animate-pulse-heart"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="font-display text-4xl md:text-6xl font-bold text-pink-deep mb-6 animate-slide-up">
            Yaaay! 🎉
          </h1>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-pink-dark mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            You said YES! 💕
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            You've made me the happiest person ever! 
          </p>
          <p className="text-lg text-gray-600 mb-12 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            I can't wait to spend Valentine's Day with you! 💝
          </p>

          {/* Cute Message Box */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-pink-lg animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <p className="text-2xl font-display font-semibold text-pink-deep mb-4">
              💌 My Valentine 💌
            </p>
            <p className="text-gray-600 italic">
              "You're the reason I smile a little brighter, laugh a little louder, and love a lot more."
            </p>
          </div>

          {/* Reset Button */}
          <button
            onClick={() => {
              setCurrentView('question')
              setNoCount(0)
            }}
            className="mt-12 text-pink-deep/60 hover:text-pink-deep transition-colors animate-fade-in"
            style={{ animationDelay: '1.2s' }}
          >
            Start over ↺
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {currentView === 'question' && <QuestionView />}
      {currentView === 'convincer' && <ConvincerView />}
      {currentView === 'emotional' && <EmotionalView />}
      {currentView === 'success' && <SuccessView />}
    </div>
  )
}

export default App
