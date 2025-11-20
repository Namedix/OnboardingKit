'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

// Check if animation has been shown outside component to avoid re-evaluating
const shouldAnimate = () => {
  if (typeof window === 'undefined') return true
  const hasShown = sessionStorage.getItem('navAnimated')
  if (!hasShown) {
    sessionStorage.setItem('navAnimated', 'true')
    return true
  }
  return false
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const shouldAnimateNav = useRef(shouldAnimate())
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl border-b-2 border-purple-100'
          : 'bg-transparent'
      }`}
      initial={shouldAnimateNav.current ? { y: -100 } : { y: 0 }}
      animate={{ y: 0 }}
      transition={shouldAnimateNav.current ? { duration: 0.6, ease: 'easeOut' } : { duration: 0 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer no-underline">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                if (isHomePage) {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm sm:text-base">OK</span>
              </div>
              <div>
                <span className="text-lg sm:text-xl font-bold text-gray-900">OnboardingKit</span>
                <div className="hidden sm:block text-[10px] text-gray-500 -mt-1">
                  Native Mobile Onboarding
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink href={isHomePage ? "#features" : "/#features"}>Features</NavLink>
            <NavLink href={isHomePage ? "#builder" : "/#builder"}>Builder</NavLink>
            <NavLink href={isHomePage ? "#analytics" : "/#analytics"}>Analytics</NavLink>
            <NavLink href={isHomePage ? "#preview" : "/#preview"}>Preview</NavLink>
            <NavLink href={isHomePage ? "#templates" : "/#templates"}>Templates</NavLink>
            <NavLink href="/generator" isPage isAI>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="url(#aiGradient)">
                <defs>
                  <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9333ea" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
                <path fillRule="evenodd" clipRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 010 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a2.625 2.625 0 00-1.91-1.91l-1.036-.258a.75.75 0 010-1.456l1.036-.258a2.625 2.625 0 001.91-1.91l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.728.568l.394 1.933c.155.641.644 1.13 1.285 1.285l1.933.394a.75.75 0 010 1.456l-1.933.394c-.641.155-1.13.644-1.285 1.285l-.394 1.933a.75.75 0 01-1.456 0l-.394-1.933a1.5 1.5 0 00-1.285-1.285l-1.933-.394a.75.75 0 010-1.456l1.933-.394a1.5 1.5 0 001.285-1.285l.394-1.933A.75.75 0 0116.5 15z" />
              </svg>
              AI Generator
            </NavLink>
          </div>

          {/* CTA Button */}
          <motion.button
            className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg text-sm sm:text-base hover:from-purple-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Join Waitlist
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}

function NavLink({ href, children, isPage = false, isAI = false }: { href: string; children: React.ReactNode; isPage?: boolean; isAI?: boolean }) {
  const pathname = usePathname()
  
  // If it's a page link, use Next.js Link for client-side navigation
  if (isPage) {
    return (
      <Link
        href={href}
        className={`font-medium transition-colors relative group no-underline ${
          isPage ? 'flex items-center gap-1.5' : ''
        } ${
          isAI 
            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent hover:from-purple-700 hover:to-indigo-700' 
            : 'text-gray-600 hover:text-purple-600'
        }`}
      >
        {children}
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 transition-all group-hover:w-full" />
      </Link>
    )
  }
  
  // For hash links, check if we need to navigate to home first
  const isOnHomePage = pathname === '/'
  const finalHref = isOnHomePage ? href : `/${href}`
  
  return (
    <Link
      href={finalHref}
      className={`font-medium transition-colors relative group no-underline ${
        isPage ? 'flex items-center gap-1.5' : ''
      } ${
        isAI 
          ? 'bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent hover:from-purple-700 hover:to-indigo-700' 
          : 'text-gray-600 hover:text-purple-600'
      }`}
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 transition-all group-hover:w-full" />
    </Link>
  )
}

