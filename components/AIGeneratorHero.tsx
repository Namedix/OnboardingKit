'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import PixelSparkle from './PixelSparkle'

export default function AIGeneratorHero() {
  const [step, setStep] = useState<'input' | 'loading' | 'result'>('input')
  const [appDescription, setAppDescription] = useState('')
  const [appUrl, setAppUrl] = useState('')
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])

  const features = [
    { id: 'notifications', label: '🔔 Notifications', color: 'bg-purple-100 text-purple-700 border-purple-300' },
    { id: 'location', label: '📍 Location', color: 'bg-blue-100 text-blue-700 border-blue-300' },
    { id: 'camera', label: '📷 Camera', color: 'bg-green-100 text-green-700 border-green-300' },
    { id: 'contacts', label: '👥 Contacts', color: 'bg-pink-100 text-pink-700 border-pink-300' },
    { id: 'payments', label: '💳 Payments', color: 'bg-orange-100 text-orange-700 border-orange-300' },
    { id: 'biometric', label: '🔐 Biometric', color: 'bg-indigo-100 text-indigo-700 border-indigo-300' },
  ]

  const toggleFeature = (id: string) => {
    setSelectedFeatures(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const handleContinue = () => {
    setStep('loading')
    // Simulate AI generation
    setTimeout(() => {
      setStep('result')
    }, 3500)
  }

  const handleReset = () => {
    setStep('input')
    setAppDescription('')
    setAppUrl('')
    setSelectedFeatures([])
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl" />
      
      {/* Pixel sparkles decoration */}
      <div className="absolute top-32 left-[10%]">
        <PixelSparkle color="purple" size="sm" />
      </div>
      <div className="absolute top-48 right-[12%]">
        <PixelSparkle color="blue" size="md" />
      </div>
      <div className="absolute bottom-40 left-[15%]">
        <PixelSparkle color="pink" size="sm" />
      </div>
      <div className="absolute bottom-56 right-[20%]">
        <PixelSparkle color="green" size="xs" />
      </div>
      <div className="absolute top-[60%] left-[8%]">
        <PixelSparkle color="purple" size="xs" />
      </div>
      <div className="absolute top-[40%] right-[8%]">
        <PixelSparkle color="pink" size="sm" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {step === 'input' && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Header */}
              <div className="text-center mb-12">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-purple-200 rounded-full mb-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <span className="text-2xl">✨</span>
                  <span className="text-sm font-semibold text-purple-700">AI Onboarding Generator</span>
                </motion.div>

                <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                  Drop a link or describe your app,
                  <br />
                  <span className="text-gradient">get onboarding in seconds</span>
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Our AI analyzes your app and generates a complete onboarding flow. 
                  Drop a link to extract your design system, or describe it in your own words.
                </p>
              </div>

              {/* Input Card */}
              <motion.div
                className="bg-white border-2 border-gray-200 rounded-3xl p-8 sm:p-10 shadow-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="space-y-6">
                  {/* URL Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      App Store or Website Link 
                      <span className="ml-2 text-xs font-normal text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                        ✨ Extracts design system
                      </span>
                    </label>
                    <input
                      type="url"
                      value={appUrl}
                      onChange={(e) => setAppUrl(e.target.value)}
                      placeholder="https://apps.apple.com/app/your-app or https://yourapp.com"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all text-gray-900 placeholder:text-gray-400"
                    />
                    <p className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      We'll analyze colors, typography, and style from your app or website
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="px-2 bg-white text-gray-500 font-medium">OR</span>
                    </div>
                  </div>

                  {/* Text Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Describe your app
                    </label>
                    <textarea
                      value={appDescription}
                      onChange={(e) => setAppDescription(e.target.value)}
                      placeholder="e.g., A fitness app that helps users track workouts, set goals, and connect with personal trainers..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all resize-none text-gray-900 placeholder:text-gray-400"
                      rows={3}
                    />
                  </div>

                  {/* Feature Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Which permissions does your app need?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {features.map((feature) => (
                        <motion.button
                          key={feature.id}
                          onClick={() => toggleFeature(feature.id)}
                          className={`px-4 py-2 rounded-full border-2 font-medium text-sm transition-all ${
                            selectedFeatures.includes(feature.id)
                              ? `${feature.color} scale-105 shadow-md`
                              : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {feature.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Continue Button */}
                  <motion.button
                    onClick={handleContinue}
                    disabled={!appDescription.trim() && !appUrl.trim()}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                      appDescription.trim() || appUrl.trim()
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-lg hover:shadow-xl'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                    whileHover={appDescription.trim() || appUrl.trim() ? { scale: 1.02 } : {}}
                    whileTap={appDescription.trim() || appUrl.trim() ? { scale: 0.98 } : {}}
                  >
                    Generate Onboarding →
                  </motion.button>

                  <p className="text-xs text-gray-500 text-center">
                    Generation typically takes 3-5 seconds
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="text-center py-20"
            >
              <div className="bg-white border-2 border-purple-200 rounded-3xl p-12 shadow-2xl max-w-2xl mx-auto">
                {/* Animated Logo */}
                <motion.div
                  className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 1, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  <span className="text-white font-bold text-3xl">OK</span>
                </motion.div>

                {/* Loading Steps */}
                <div className="space-y-4 mb-8">
                  {[
                    { text: appUrl ? 'Extracting design system from link' : 'Analyzing your app description', delay: 0 },
                    { text: 'Generating onboarding screens', delay: 0.8 },
                    { text: 'Creating copy and interactions', delay: 1.6 },
                    { text: 'Building preview...', delay: 2.4 },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: item.delay }}
                      className="flex items-center justify-center gap-3 text-gray-700"
                    >
                      <motion.div
                        className="w-2 h-2 bg-purple-500 rounded-full"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: item.delay }}
                      />
                      <span className="font-medium">{item.text}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-600 to-indigo-600"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3.5, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-8">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 border-2 border-green-300 rounded-full mb-6"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                >
                  <span className="text-2xl">🎉</span>
                  <span className="text-sm font-semibold text-green-700">Onboarding Generated!</span>
                </motion.div>

                <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                  Your onboarding is ready
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Scan the QR code below to preview your onboarding on your device via App Clips (iOS) or Instant Apps (Android)
                </p>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-3xl p-10 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* QR Code */}
                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-purple-500/20 blur-2xl rounded-full" />
                      <div className="relative bg-white p-6 rounded-2xl shadow-2xl border-2 border-purple-200">
                        <img
                          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://google.com"
                          alt="QR Code"
                          className="w-48 h-48"
                        />
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-gray-500">Scan with your phone camera</p>
                  </motion.div>

                  {/* Details */}
                  <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    {appUrl && (
                      <div>
                        <h3 className="text-xl font-bold mb-2">App Link:</h3>
                        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
                          <p className="text-gray-700 font-mono text-sm break-all">{appUrl}</p>
                          <p className="text-xs text-purple-600 mt-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            Design system extracted
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {appDescription && (
                      <div>
                        <h3 className="text-xl font-bold mb-2">What you described:</h3>
                        <p className="text-gray-600 bg-gray-50 rounded-lg p-4 border border-gray-200">
                          {appDescription}
                        </p>
                      </div>
                    )}

                    {selectedFeatures.length > 0 && (
                      <div>
                        <h3 className="text-xl font-bold mb-2">Permissions included:</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedFeatures.map((id) => {
                            const feature = features.find(f => f.id === id)
                            return feature ? (
                              <span
                                key={id}
                                className={`px-3 py-1.5 rounded-full text-sm font-medium ${feature.color} border-2`}
                              >
                                {feature.label}
                              </span>
                            ) : null
                          })}
                        </div>
                      </div>
                    )}

                    <div className="pt-4 space-y-3">
                      <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl">
                        Open in Editor
                      </button>
                      <button
                        onClick={handleReset}
                        className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all"
                      >
                        Generate Another
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

