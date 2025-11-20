'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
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
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <motion.a
            href="/"
            className="flex items-center gap-2 cursor-pointer"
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
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink href={isHomePage ? "#features" : "/#features"}>Features</NavLink>
            <NavLink href={isHomePage ? "#builder" : "/#builder"}>Builder</NavLink>
            <NavLink href={isHomePage ? "#analytics" : "/#analytics"}>Analytics</NavLink>
            <NavLink href={isHomePage ? "#preview" : "/#preview"}>Preview</NavLink>
            <NavLink href={isHomePage ? "#templates" : "/#templates"}>Templates</NavLink>
            <NavLink href="/generator" isPage>AI Generator</NavLink>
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

function NavLink({ href, children, isPage = false }: { href: string; children: React.ReactNode; isPage?: boolean }) {
  return (
    <a
      href={href}
      className={`text-gray-600 hover:text-purple-600 font-medium transition-colors relative group ${
        isPage ? 'flex items-center gap-1' : ''
      }`}
    >
      {children}
      {isPage && (
        <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      )}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 transition-all group-hover:w-full" />
    </a>
  )
}

