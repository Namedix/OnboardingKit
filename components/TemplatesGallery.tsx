'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const templates = [
  {
    name: 'Finance Onboarding',
    category: 'Banking',
    badge: '💳',
    screens: 5,
    color: 'from-blue-400 to-cyan-400',
    description: 'KYC, account setup, security verification',
    conversionRate: 82,
  },
  {
    name: 'Fitness App Flow',
    category: 'Health',
    badge: '🏃',
    screens: 4,
    color: 'from-green-400 to-emerald-400',
    description: 'Goals, activity level, preferences',
    conversionRate: 89,
  },
  {
    name: 'Social Network',
    category: 'Social',
    badge: '👥',
    screens: 6,
    color: 'from-purple-400 to-pink-400',
    description: 'Profile, interests, follow suggestions',
    conversionRate: 76,
  },
  {
    name: 'E-commerce Setup',
    category: 'Shopping',
    badge: '🛍️',
    screens: 4,
    color: 'from-orange-400 to-red-400',
    description: 'Preferences, sizes, payment setup',
    conversionRate: 85,
  },
  {
    name: 'Productivity Suite',
    category: 'Productivity',
    badge: '⚡',
    screens: 5,
    color: 'from-indigo-400 to-purple-400',
    description: 'Workspace, integrations, notifications',
    conversionRate: 91,
  },
  {
    name: 'Dating App',
    category: 'Dating',
    badge: '❤️',
    screens: 7,
    color: 'from-pink-400 to-rose-400',
    description: 'Profile, photos, preferences, matching',
    conversionRate: 73,
  },
]

export default function TemplatesGallery() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-block px-4 py-1 mb-4 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Templates
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Start with
            <br />
            <span className="text-gradient">battle-tested templates</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handcrafted onboarding flows inspired by the world's best apps. 
            Customize to match your brand in minutes.
          </p>
        </motion.div>

        {/* Templates grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {templates.map((template, index) => (
            <TemplateCard key={index} {...template} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          className="text-center bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-2xl p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-3">Need something custom?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Build from scratch with our drag-and-drop builder, or let AI create a unique onboarding flow tailored to your app in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="/#builder"
              className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-purple-400 hover:bg-purple-50 hover:text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transform hover:scale-105 transition-all shadow-md"
            >
              Use Builder
            </a>
            <Link 
              href="/generator"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transform hover:scale-105 transition-all shadow-lg flex items-center gap-2 no-underline"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 010 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a2.625 2.625 0 00-1.91-1.91l-1.036-.258a.75.75 0 010-1.456l1.036-.258a2.625 2.625 0 001.91-1.91l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.728.568l.394 1.933c.155.641.644 1.13 1.285 1.285l1.933.394a.75.75 0 010 1.456l-1.933.394c-.641.155-1.13.644-1.285 1.285l-.394 1.933a.75.75 0 01-1.456 0l-.394-1.933a1.5 1.5 0 00-1.285-1.285l-1.933-.394a.75.75 0 010-1.456l1.933-.394a1.5 1.5 0 001.285-1.285l.394-1.933A.75.75 0 0116.5 15z" />
              </svg>
              Try AI Generator
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TemplateCard({ 
  name, 
  category, 
  badge, 
  screens, 
  color, 
  description,
  conversionRate,
  index
}: {
  name: string
  category: string
  badge: string
  screens: number
  color: string
  description: string
  conversionRate: number
  index: number
}) {
  return (
    <motion.div 
      className="group relative bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-purple-300 hover:shadow-xl cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px", amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Preview area */}
      <div className={`h-48 bg-gradient-to-br ${color} relative overflow-hidden`}>
        {/* Pixel grid overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border border-white/20" />
            ))}
          </div>
        </div>
        
        {/* Mock screens */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 p-6">
          {Array.from({ length: Math.min(screens, 3) }).map((_, i) => (
            <div
              key={i}
              className="bg-white/90 rounded-lg shadow-lg"
              style={{
                width: '60px',
                height: '100px',
                transform: `translateX(${(i - 1) * 10}px) rotate(${(i - 1) * 5}deg)`,
                zIndex: 3 - i,
              }}
            >
              <div className="h-full flex flex-col p-2">
                <div className="h-1 bg-gray-300 rounded mb-2" />
                <div className="h-1 bg-gray-200 rounded mb-2 w-2/3" />
                <div className="flex-1 bg-gray-100 rounded mt-2" />
                <div className="h-1 bg-purple-400 rounded mt-2" />
              </div>
            </div>
          ))}
        </div>

        {/* Badge */}
        <div className="absolute top-4 right-4 text-3xl filter drop-shadow-lg">
          {badge}
        </div>

        {/* Conversion rate badge */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-green-500 text-white rounded-lg text-sm font-bold shadow-lg flex items-center gap-1">
          <span className="text-xs">📈</span>
          <span>{conversionRate}%</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
            {category}
          </div>
          <div className="text-sm text-gray-500">
            {screens} screens
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-purple-600 transition-colors">
          {name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3">
          {description}
        </p>

        {/* Conversion rate info */}
        <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-500">Avg. completion rate:</div>
          <div className="text-sm font-bold text-green-600">{conversionRate}%</div>
        </div>
      </div>
    </motion.div>
  )
}

