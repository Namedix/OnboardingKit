'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function QRPreview() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-10" />
      
      {/* Pixel art decorations */}
      <div className="absolute top-20 right-10 w-16 h-16 opacity-10">
        <PixelQRIcon />
      </div>
      <div className="absolute bottom-40 left-10 w-12 h-12 opacity-10">
        <PixelScanIcon />
      </div>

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
            className="inline-block px-4 py-1 mb-4 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Instant Preview
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Scan & test with
            <br />
            <span className="text-gradient">native App Clips</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Not a web preview—a <span className="font-semibold text-gray-900">real native app experience</span> via 
            App Clips (iOS) and Instant Apps (Android). No downloads, no TestFlight, just scan and go.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="max-w-5xl mx-auto">
          {/* Browser mockup with QR code */}
          <motion.div
            className="bg-gradient-to-br from-gray-50 to-purple-50/30 rounded-2xl border-2 border-gray-200 p-4 sm:p-8 shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Browser chrome */}
            <div className="bg-gray-900 rounded-t-xl p-3 sm:p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div className="flex-1 bg-gray-800 rounded px-3 py-1 ml-3">
                  <span className="text-xs text-gray-400 font-mono">app.onboardingkit.dev/builder</span>
                </div>
              </div>
            </div>

            {/* Browser content */}
            <div className="bg-white rounded-b-xl p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row gap-8 items-center">
                {/* Left: Editor preview */}
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-purple-500 rounded-sm" />
                    <span className="text-sm font-semibold text-gray-700">Web Builder</span>
                  </div>

                  {/* Mini phone screens preview */}
                  <div className="flex gap-3 mb-6">
                    {[
                      { color: 'from-orange-400 to-pink-400', emoji: '👋' },
                      { color: 'from-purple-400 to-pink-500', emoji: '🎨' },
                      { color: 'from-blue-400 to-cyan-400', emoji: '🚀' },
                    ].map((screen, i) => (
                      <div key={i} className="flex-1">
                        <div className={`aspect-[9/16] bg-gradient-to-br ${screen.color} rounded-lg shadow-lg flex items-center justify-center text-3xl`}>
                          {screen.emoji}
                        </div>
                        <div className="text-center mt-2 text-xs text-gray-500">
                          Screen {i + 1}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <div className="flex-1 px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-600 text-center">
                      Edit
                    </div>
                    <div className="flex-1 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-semibold text-center">
                      Preview →
                    </div>
                  </div>
                </div>

                {/* Center: Arrow */}
                <div className="hidden lg:block">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-purple-400">
                    <path d="M10 20H30M30 20L24 14M30 20L24 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Right: QR Code + Native indicators */}
                <div className="flex-shrink-0">
                  <div className="bg-white border-4 border-purple-200 rounded-2xl p-6 shadow-xl relative">
                    {/* Native badge */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-xs font-bold shadow-lg">
                      100% Native
                    </div>

                    <div className="text-center mb-3 mt-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        Live
                      </div>
                    </div>
                    
                    {/* Actual QR Code - Google.com */}
                    <div className="flex justify-center">
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://google.com" 
                        alt="QR Code"
                        width={200}
                        height={200}
                        className="rounded-lg"
                      />
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-gray-700 bg-gray-50 rounded-lg px-3 py-2">
                        <span className="text-lg">🍎</span>
                        <span className="font-semibold">App Clips</span>
                        <span className="text-gray-500">• Native iOS</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-700 bg-gray-50 rounded-lg px-3 py-2">
                        <span className="text-lg">🤖</span>
                        <span className="font-semibold">Instant Apps</span>
                        <span className="text-gray-500">• Native Android</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Benefits grid - emphasizing native */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <motion.div
              className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="font-bold text-gray-900 mb-2">True Native Performance</h3>
              <p className="text-sm text-gray-600">
                Not a WebView or PWA. Real Swift/Kotlin code running natively on the device
              </p>
            </motion.div>

            <motion.div
              className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">No Installation Required</h3>
              <p className="text-sm text-gray-600">
                Scan, and the native app launches instantly. No App Store, no waiting
              </p>
            </motion.div>

            <motion.div
              className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="font-bold text-gray-900 mb-2">Exact Production UI</h3>
              <p className="text-sm text-gray-600">
                What you see in the preview is exactly what users will see in your app
              </p>
            </motion.div>
          </div>

          {/* Why native matters callout */}
          <motion.div
            className="mt-12 bg-gradient-to-br from-blue-900 to-purple-900 text-white border-2 border-blue-800 rounded-2xl p-8 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-3xl" />
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="text-4xl">⚡</div>
                <div className="flex-1">
                  <h4 className="font-bold text-white mb-3 text-xl">Why Native App Experience Matters</h4>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-blue-100 text-sm mb-2">
                        <span className="font-semibold text-white">❌ Web Preview:</span> Laggy, limited APIs, doesn't feel real
                      </p>
                      <p className="text-blue-100 text-sm">
                        <span className="font-semibold text-white">✅ App Clips/Instant Apps:</span> Native speed, full device APIs, authentic UX
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-100 text-sm">
                        Your stakeholders and testers experience the <span className="font-semibold text-white">exact same performance and feel</span> as 
                        your production app. No surprises at launch.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-medium">
                      Native Swift/Kotlin
                    </span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-medium">
                      Full Device APIs
                    </span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-medium">
                      60fps Animations
                    </span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-medium">
                      Production-Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function PixelQRIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
      <rect x="4" y="4" width="16" height="16" fill="currentColor" opacity="0.3" />
      <rect x="8" y="8" width="8" height="8" fill="currentColor" opacity="0.5" />
      <rect x="10" y="10" width="4" height="4" fill="currentColor" />
      
      <rect x="28" y="4" width="16" height="16" fill="currentColor" opacity="0.3" />
      <rect x="32" y="8" width="8" height="8" fill="currentColor" opacity="0.5" />
      <rect x="34" y="10" width="4" height="4" fill="currentColor" />
      
      <rect x="4" y="28" width="16" height="16" fill="currentColor" opacity="0.3" />
      <rect x="8" y="32" width="8" height="8" fill="currentColor" opacity="0.5" />
      <rect x="10" y="34" width="4" height="4" fill="currentColor" />
    </svg>
  )
}

function PixelScanIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
      <rect x="8" y="8" width="32" height="32" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <path d="M8 24H40" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <circle cx="24" cy="24" r="6" fill="currentColor" opacity="0.4" />
    </svg>
  )
}

