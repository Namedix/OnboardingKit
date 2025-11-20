'use client'

import { motion } from 'framer-motion'

const onboardingSteps = [
  {
    title: 'Welcome',
    emoji: '👋',
    color: 'from-orange-400 to-pink-400',
    users: 1000,
    dropoff: 0,
    eventCode: 'onboarding_start',
  },
  {
    title: 'Permissions',
    emoji: '🔔',
    color: 'from-purple-400 to-pink-500',
    users: 850,
    dropoff: 150,
    eventCode: 'permissions_screen',
  },
  {
    title: 'Setup Profile',
    emoji: '👤',
    color: 'from-blue-400 to-cyan-400',
    users: 720,
    dropoff: 130,
    eventCode: 'profile_setup',
  },
  {
    title: 'Complete',
    emoji: '✓',
    color: 'from-green-400 to-emerald-400',
    users: 680,
    dropoff: 40,
    eventCode: 'onboarding_complete',
  },
]

export default function DropoffVisualization() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-block px-4 py-1 mb-4 bg-red-100 text-red-700 rounded-full text-sm font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Drop-off Analytics
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            See exactly where users drop off
            <br />
            <span className="text-gradient">— in real time</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Track every interaction. Our SDK sends events from each screen, 
            giving you pixel-perfect visibility into user behavior.
          </p>
        </motion.div>

        {/* Main visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Flow visualization */}
          <div>
            <motion.h3 
              className="text-lg font-bold mb-6 text-gray-900 flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-2 h-2 bg-purple-500 rounded-sm" />
              User Journey Flow
            </motion.h3>
            
            <div className="space-y-6">
              {onboardingSteps.map((step, index) => (
                <div key={index}>
                  <StepCard step={step} index={index} />
                  {index < onboardingSteps.length - 1 && <StepConnector nextStep={onboardingSteps[index + 1]} />}
                </div>
              ))}
            </div>

            {/* Summary stats */}
            <motion.div 
              className="mt-8 grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4">
                <div className="text-2xl font-bold text-green-600">68%</div>
                <div className="text-sm text-gray-600">Completion Rate</div>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-pink-50 border border-red-200 rounded-xl p-4">
                <div className="text-2xl font-bold text-red-600">32%</div>
                <div className="text-sm text-gray-600">Total Drop-off</div>
              </div>
            </motion.div>
          </div>

          {/* Right: Code integration */}
          <div>
            <motion.h3 
              className="text-lg font-bold mb-6 text-gray-900 flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-2 h-2 bg-blue-500 rounded-sm" />
              SDK Integration
            </motion.h3>

            {/* Code example */}
            <motion.div 
              className="bg-gray-900 rounded-xl p-6 shadow-2xl border border-gray-800 mb-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs text-gray-400 font-mono">OnboardingViewController.swift</span>
              </div>
              <pre className="text-sm font-mono leading-relaxed">
                <code>
                  <span className="text-purple-400">import</span> <span className="text-blue-400">OnboardingKit</span>
                  {'\n\n'}
                  <span className="text-gray-500">// Track each screen view</span>
                  {'\n'}
                  <span className="text-blue-400">OnboardingKit</span>.<span className="text-yellow-400">track</span>(<span className="text-green-400">"onboarding_start"</span>)
                  {'\n\n'}
                  <span className="text-gray-500">// Automatic drop-off detection</span>
                  {'\n'}
                  <span className="text-pink-400">onViewDidDisappear</span> {'{'}
                  {'\n'}
                  {'  '}<span className="text-blue-400">OnboardingKit</span>.<span className="text-yellow-400">trackExit</span>()
                  {'\n'}
                  {'}'}
                </code>
              </pre>
            </motion.div>

            {/* Live events feed */}
            <motion.div 
              className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-xl p-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-gray-700">Live Events</span>
              </div>
              
              <div className="space-y-2">
                {[
                  { event: 'onboarding_start', time: '2ms ago', color: 'green' },
                  { event: 'permissions_screen', time: '4s ago', color: 'blue' },
                  { event: 'profile_setup', time: '8s ago', color: 'purple' },
                  { event: 'user_dropped_off', time: '12s ago', color: 'red' },
                ].map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="bg-white/80 rounded-lg p-3 font-mono text-xs flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-sm bg-${log.color}-500`} />
                      <span className="text-gray-700">{log.event}</span>
                    </div>
                    <span className="text-gray-400">{log.time}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tech stack badges */}
            <motion.div 
              className="mt-6 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-mono text-gray-600">
                Real-time WebSocket
              </span>
              <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-mono text-gray-600">
                Event Streaming
              </span>
              <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-mono text-gray-600">
                Auto-batching
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StepCard({ step, index }: { step: typeof onboardingSteps[0]; index: number }) {
  const percentage = ((step.users / onboardingSteps[0].users) * 100).toFixed(0)
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative"
    >
      <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 hover:shadow-lg transition-all">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center text-2xl shadow-md`}>
              {step.emoji}
            </div>
            <div>
              <div className="font-bold text-gray-900">{step.title}</div>
              <div className="text-xs font-mono text-gray-500">{step.eventCode}</div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{step.users}</div>
            <div className="text-xs text-gray-500">users</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${percentage}%` }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
          />
        </div>

        {step.dropoff > 0 && (
          <div className="mt-3 text-sm text-red-600 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
            <span className="font-semibold">{step.dropoff} users dropped off</span>
            <span className="text-gray-400">({((step.dropoff / onboardingSteps[index - 1]?.users) * 100).toFixed(1)}%)</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}

function StepConnector({ nextStep }: { nextStep: typeof onboardingSteps[0] }) {
  return (
    <div className="flex items-center gap-4 py-2 pl-6">
      <div className="flex flex-col items-center">
        <div className="w-0.5 h-6 bg-gradient-to-b from-purple-300 to-gray-200" />
        <div className="w-2 h-2 bg-purple-400 rounded-full" />
        <div className="w-0.5 h-6 bg-gradient-to-b from-gray-200 to-purple-300" />
      </div>
      <div className="text-sm text-gray-500 flex items-center gap-2">
        <span className="font-mono">→</span>
        <span>{nextStep.users} continue</span>
      </div>
    </div>
  )
}
