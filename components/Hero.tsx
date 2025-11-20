'use client'

import { useState, useEffect } from 'react'
import PixelSparkle from './PixelSparkle'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Hero() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { language, setLanguage } = useLanguage()
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock API call
    console.log('Waitlist signup:', email)
    setIsSubmitted(true)
    setTimeout(() => {
      setEmail('')
      setIsSubmitted(false)
    }, 3000)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50/30 to-blue-50/30">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Pixel sparkles decoration */}
      <div className="absolute top-20 left-[10%]">
        <PixelSparkle color="purple" size="sm" />
      </div>
      <div className="absolute top-40 right-[15%]">
        <PixelSparkle color="blue" size="md" />
      </div>
      <div className="absolute bottom-32 left-[20%]">
        <PixelSparkle color="pink" size="sm" />
      </div>
      <div className="absolute bottom-48 right-[25%]">
        <PixelSparkle color="green" size="xs" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Pixel badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 mt-12 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-full shadow-sm">
          <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-sm animate-pulse" />
          <span className="text-sm font-medium text-gray-700">
            Launching Soon
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Build onboarding that
          <br />
          <span className="text-gradient glow">actually converts</span>
        </h1>

        {/* Subheader */}
        <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
          OnboardingKit is a dev-first onboarding builder with native SDKs for iOS and Android, 
          soon React Native & Flutter. Drag-and-drop onboarding screens in the web builder, 
          run A/B tests, analyze drop-offs, and ship high-converting flows without shipping new versions.
        </p>

        {/* Countdown timer */}
        <CountdownTimer targetDate={new Date('2025-12-31T00:00:00')} />

        {/* Waitlist form */}
        <div className="mt-12 max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 px-6 py-4 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all bg-white/80 backdrop-blur-sm"
            />
            <button
              type="submit"
              disabled={isSubmitted}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitted ? '✓ Joined!' : 'Join Waitlist'}
            </button>
          </form>
          <p className="mt-4 text-sm text-gray-500">
            Join 1,000+ developers waiting for early access
          </p>
        </div>

        {/* Code snippet decoration */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-gray-900 rounded-lg p-6 text-left shadow-2xl border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs text-gray-400 font-mono">
                  {language === 'swift' ? 'AppDelegate.swift' : 'MainActivity.kt'}
                </span>
              </div>
              
              {/* Language Toggle */}
              <div className="flex items-center gap-1 bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setLanguage('swift')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                    language === 'swift'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  Swift
                </button>
                <button
                  onClick={() => setLanguage('kotlin')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                    language === 'kotlin'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  Kotlin
                </button>
              </div>
            </div>
            <pre className="text-sm font-mono leading-relaxed">
              {language === 'swift' ? (
                <code>
                  <span className="text-gray-500">// Install OnboardingKit SDK</span>
                  {'\n'}
                  <span className="text-purple-400">import</span> <span className="text-blue-400">OnboardingKit</span>
                  {'\n\n'}
                  <span className="text-gray-500">// Initialize with your API key</span>
                  {'\n'}
                  <span className="text-cyan-300">OnboardingKit</span><span className="text-gray-400">.</span><span className="text-yellow-400">initialize</span><span className="text-gray-300">(</span><span className="text-green-400">"your-api-key"</span><span className="text-gray-300">)</span>
                  {'\n\n'}
                  <span className="text-gray-500">// That's it! Your onboarding is live 🚀</span>
                </code>
              ) : (
                <code>
                  <span className="text-gray-500">// Install OnboardingKit SDK</span>
                  {'\n'}
                  <span className="text-purple-400">import</span> <span className="text-blue-400">com.onboardingkit.OnboardingKit</span>
                  {'\n\n'}
                  <span className="text-gray-500">// Initialize with your API key</span>
                  {'\n'}
                  <span className="text-cyan-300">OnboardingKit</span><span className="text-gray-400">.</span><span className="text-yellow-400">initialize</span><span className="text-gray-300">(</span><span className="text-green-400">"your-api-key"</span><span className="text-gray-300">)</span>
                  {'\n\n'}
                  <span className="text-gray-500">// That's it! Your onboarding is live 🚀</span>
                </code>
              )}
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}

function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime()
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className="flex justify-center gap-4 sm:gap-6">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-lg px-4 sm:px-6 py-3 sm:py-4 shadow-lg min-w-[70px] sm:min-w-[90px]">
            <div className="text-3xl sm:text-4xl font-bold text-gradient">
              {value.toString().padStart(2, '0')}
            </div>
          </div>
          <div className="text-xs sm:text-sm text-gray-600 mt-2 font-medium uppercase tracking-wider">
            {unit}
          </div>
        </div>
      ))}
    </div>
  )
}

