'use client'

import { motion } from 'framer-motion'
import PixelIcon from './PixelIcon'

const features: Array<{
  icon: string
  title: string
  description: string
  color: 'purple' | 'blue' | 'green' | 'pink'
}> = [
  {
    icon: 'mobile',
    title: 'Native SDKs',
    description: 'Production-ready SDKs for iOS and Android with Swift and Kotlin. React Native and Flutter SDKs coming Q1 2026.',
    color: 'purple',
  },
  {
    icon: 'code',
    title: 'Web Builder',
    description: 'Drag-and-drop interface to design onboarding flows. No coding required, but fully customizable with code when you need it.',
    color: 'blue',
  },
  {
    icon: 'chart',
    title: 'A/B Testing Suite',
    description: 'Run experiments on your onboarding flows. Test different variations, measure impact, and automatically optimize for conversions.',
    color: 'green',
  },
  {
    icon: 'analytics',
    title: 'Analytics Dashboard',
    description: 'Deep insights into user behavior, drop-off points, completion rates, and conversion funnels. Know exactly where users struggle.',
    color: 'pink',
  },
  {
    icon: 'templates',
    title: 'Template Library',
    description: 'Handcrafted templates inspired by top-performing apps like AICal, Notion, and Superhuman. Start with best practices.',
    color: 'purple',
  },
  {
    icon: 'ai',
    title: 'AI Generator',
    description: 'Describe your app in plain English and get a complete onboarding flow with screens, copy, and user flows generated instantly.',
    color: 'blue',
  },
]

export default function Features() {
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
            className="inline-block px-4 py-1 mb-4 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Features
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Everything you need to
            <br />
            <span className="text-gradient">ship better onboarding</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Built for developers who want powerful tools without the complexity
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>

        {/* Tech stack callout */}
        <motion.div 
          className="mt-20 bg-gradient-to-br from-gray-50 to-purple-50 border border-gray-200 rounded-2xl p-8 sm:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div 
              className="flex-1"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-3">Developer-first API</h3>
              <p className="text-gray-600 mb-4">
                Type-safe SDKs, comprehensive documentation, and webhook support. 
                Integrate in minutes, not days.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-mono">Swift</span>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-mono">Kotlin</span>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-mono">TypeScript</span>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-mono">REST API</span>
              </div>
            </motion.div>
            <motion.div 
              className="bg-gray-900 rounded-lg p-6 text-left shadow-xl border border-gray-800 min-w-[280px]"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <pre className="text-xs font-mono">
                <code>
                  <span className="text-purple-400">OnboardingKit</span>
                  <span className="text-gray-400">.</span>
                  <span className="text-yellow-400">show</span>
                  <span className="text-gray-400">{"()"}</span>
                  {'\n'}
                  <span className="text-gray-400">  .</span>
                  <span className="text-blue-400">onComplete</span>
                  <span className="text-gray-400">{" { "}</span>
                  {'\n'}
                  <span className="text-green-400">    print</span>
                  <span className="text-gray-400">{"("}</span>
                  <span className="text-orange-400">"Done!"</span>
                  <span className="text-gray-400">{")"}</span>
                  {'\n'}
                  <span className="text-gray-400">{"  }"}</span>
                </code>
              </pre>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function FeatureCard({ icon, title, description, color, index }: {
  icon: string
  title: string
  description: string
  color: 'purple' | 'blue' | 'green' | 'pink'
  index: number
}) {
  return (
    <motion.div 
      className="group relative bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-purple-300 hover:shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px", amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-blue-50/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="mb-6">
          <PixelIcon type={icon} color={color} />
        </div>
        
        <h3 className="text-xl font-bold mb-3 text-gray-900">
          {title}
        </h3>
        
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

