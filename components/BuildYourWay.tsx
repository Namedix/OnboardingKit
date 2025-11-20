'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function BuildYourWay() {
  const [activeTab, setActiveTab] = useState<'visual' | 'code'>('visual')

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-purple-50/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      {/* Pixel decorations */}
      <div className="absolute top-20 right-20 w-16 h-16 opacity-10">
        <PixelCode />
      </div>
      <div className="absolute bottom-20 left-20 w-12 h-12 opacity-10">
        <PixelDrag />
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
            className="inline-block px-4 py-1 mb-4 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Developer Experience
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Build your way
            <br />
            <span className="text-gradient">Visual or Code</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose your workflow: drag-and-drop in the visual builder or write declarative 
            YAML configs. Both sync perfectly, switch anytime.
          </p>
        </motion.div>

        {/* Tab selector */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="inline-flex bg-white border-2 border-gray-200 rounded-xl p-2 shadow-lg">
            <button
              onClick={() => setActiveTab('visual')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'visual'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              Visual Builder
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'code'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              YAML Config
            </button>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl border-2 border-gray-200 shadow-2xl overflow-hidden"
        >
          {activeTab === 'visual' ? <VisualBuilderView /> : <CodeEditorView />}
        </motion.div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <motion.div
            className="text-center p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="text-4xl mb-3">🔄</div>
            <h3 className="font-bold text-gray-900 mb-2">Two-Way Sync</h3>
            <p className="text-sm text-gray-600">
              Changes in the builder update YAML instantly. Edit YAML, see it in the builder.
            </p>
          </motion.div>

          <motion.div
            className="text-center p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="text-4xl mb-3">📦</div>
            <h3 className="font-bold text-gray-900 mb-2">Version Control</h3>
            <p className="text-sm text-gray-600">
              Commit YAML configs to Git. Review changes, roll back, merge with your team.
            </p>
          </motion.div>

          <motion.div
            className="text-center p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-gray-900 mb-2">Programmatic Control</h3>
            <p className="text-sm text-gray-600">
              Generate onboarding flows dynamically, automate with CI/CD, build custom tools.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function VisualBuilderView() {
  const [selectedElement, setSelectedElement] = useState<string>('button')
  const [screenType, setScreenType] = useState<string>('welcome')
  const [titleText, setTitleText] = useState('Welcome to App')
  const [subtitleText, setSubtitleText] = useState('Get started in just a few steps')
  const [buttonText, setButtonText] = useState('Get Started')
  const [emoji, setEmoji] = useState('👋')
  const [bgGradient, setBgGradient] = useState<string>('purple')

  const gradients = {
    purple: 'from-purple-400 to-pink-400',
    blue: 'from-blue-400 to-cyan-400',
    green: 'from-green-400 to-emerald-400',
    orange: 'from-orange-400 to-red-400',
  }

  const screenTypes = {
    welcome: { emoji: '👋', title: 'Welcome to App', subtitle: 'Get started in just a few steps' },
    permission: { emoji: '🔔', title: 'Enable Notifications', subtitle: 'Stay updated with important alerts' },
    location: { emoji: '📍', title: 'Location Access', subtitle: 'Find nearby places and services' },
    complete: { emoji: '🎉', title: 'All Set!', subtitle: 'You\'re ready to start using the app' },
  }

  const handleScreenTypeChange = (type: string) => {
    setScreenType(type)
    const screen = screenTypes[type as keyof typeof screenTypes]
    setEmoji(screen.emoji)
    setTitleText(screen.title)
    setSubtitleText(screen.subtitle)
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <span className="w-2 h-2 bg-purple-500 rounded-sm animate-pulse" />
          Drag & Drop Builder
        </h3>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Preview
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Component palette */}
        <div className="col-span-3 space-y-2">
          <div className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Components</div>
          {[
            { icon: '📝', name: 'Text Block', id: 'text' },
            { icon: '🖼️', name: 'Image', id: 'image' },
            { icon: '🔘', name: 'Button', id: 'button' },
            { icon: '✅', name: 'Checkbox', id: 'checkbox' },
            { icon: '📊', name: 'Progress', id: 'progress' },
          ].map((component, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 p-3 bg-gradient-to-r from-gray-50 to-purple-50/50 border border-gray-200 rounded-lg hover:border-purple-400 hover:shadow-md transition-all cursor-move group"
            >
              <span className="text-lg">{component.icon}</span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">{component.name}</span>
              <svg className="w-3 h-3 ml-auto text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </motion.div>
          ))}
          
          <div className="pt-4 mt-4 border-t border-gray-200">
            <div className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Screen Type</div>
            <div className="space-y-2">
              {Object.entries(screenTypes).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => handleScreenTypeChange(key)}
                  className={`w-full flex items-center gap-2 p-2 rounded-lg text-xs font-medium transition-all ${
                    screenType === key
                      ? 'bg-purple-100 text-purple-700 border-2 border-purple-400'
                      : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <span>{value.emoji}</span>
                  <span className="capitalize">{key}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="col-span-6 bg-gradient-to-br from-gray-50 via-white to-purple-50/30 rounded-xl p-8 border-2 border-dashed border-purple-300 relative">
          <div className="absolute top-4 left-4 flex gap-2 z-20">
            <div className="px-3 py-1 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-lg text-xs font-medium text-purple-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse" />
              Live Editor
            </div>
          </div>
          
          <div className="w-[280px] h-[580px] mx-auto bg-gray-900 rounded-[2.5rem] shadow-2xl p-[6px] relative">
            {/* Phone notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-2xl z-20" />
            
            {/* Phone screen - white background with proper overflow */}
            <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
              {/* Phone content */}
              <div className="w-full h-full flex flex-col justify-between px-4 pt-8 pb-6">
                <div className="text-center space-y-4 px-2 flex-shrink-0">
                  {/* Emoji - clickable */}
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedElement('emoji')}
                    className={`text-5xl inline-block cursor-pointer transition-all ${
                      selectedElement === 'emoji' ? 'ring-4 ring-purple-400 ring-offset-2 rounded-2xl' : ''
                    }`}
                  >
                    {emoji}
                  </motion.div>
                  
                  {/* Title - clickable */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedElement('title')}
                    className={`text-base font-bold cursor-pointer transition-all px-2 py-1 rounded ${
                      selectedElement === 'title' ? 'bg-purple-100 ring-2 ring-purple-400' : 'hover:bg-gray-50'
                    }`}
                  >
                    {titleText}
                  </motion.div>
                  
                  {/* Subtitle - clickable */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedElement('subtitle')}
                    className={`text-xs text-gray-600 cursor-pointer transition-all px-2 py-1 rounded ${
                      selectedElement === 'subtitle' ? 'bg-purple-100 ring-2 ring-purple-400' : 'hover:bg-gray-50'
                    }`}
                  >
                    {subtitleText}
                  </motion.div>
                </div>
                
                <div className="space-y-2 flex-shrink-0">
                  {/* Button - clickable */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedElement('button')}
                    className={`w-full h-11 bg-gradient-to-r ${gradients[bgGradient as keyof typeof gradients]} rounded-xl flex items-center justify-center text-white text-xs font-bold cursor-pointer transition-all ${
                      selectedElement === 'button' ? 'ring-4 ring-purple-400 ring-offset-2' : 'hover:shadow-lg'
                    }`}
                  >
                    {buttonText}
                  </motion.div>
                  
                  {/* Skip button */}
                  <div className="w-full h-9 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-xs font-medium">
                    Skip
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Properties panel */}
        <div className="col-span-3 space-y-4">
          <div className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Properties
          </div>

          {selectedElement === 'emoji' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-xs font-semibold text-purple-700 mb-2">Emoji Selected</div>
                <div className="grid grid-cols-4 gap-2">
                  {['👋', '🎉', '🔔', '📍', '💫', '🚀', '✨', '🎨'].map((e) => (
                    <button
                      key={e}
                      onClick={() => setEmoji(e)}
                      className={`text-2xl p-2 rounded-lg transition-all ${
                        emoji === e ? 'bg-white ring-2 ring-purple-400 scale-110' : 'hover:bg-white hover:scale-105'
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {selectedElement === 'title' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-xs font-semibold text-purple-700 mb-2">Title Text</div>
                <input 
                  type="text" 
                  value={titleText}
                  onChange={(e) => setTitleText(e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Enter title..."
                />
              </div>
            </motion.div>
          )}

          {selectedElement === 'subtitle' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-xs font-semibold text-purple-700 mb-2">Subtitle Text</div>
                <textarea 
                  value={subtitleText}
                  onChange={(e) => setSubtitleText(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 text-sm border-2 border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                  placeholder="Enter subtitle..."
                />
              </div>
            </motion.div>
          )}

          {selectedElement === 'button' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-xs font-semibold text-purple-700 mb-2">Button Text</div>
                <input 
                  type="text" 
                  value={buttonText}
                  onChange={(e) => setButtonText(e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Enter button text..."
                />
              </div>

              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-xs font-semibold text-purple-700 mb-2">Button Style</div>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(gradients).map(([key, gradient]) => (
                    <button
                      key={key}
                      onClick={() => setBgGradient(key)}
                      className={`h-10 bg-gradient-to-r ${gradient} rounded-lg transition-all ${
                        bgGradient === key ? 'ring-2 ring-purple-600 ring-offset-2 scale-105' : 'hover:scale-105'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-xs font-semibold text-purple-700 mb-2">Action</div>
                <select className="w-full px-3 py-2 text-sm border-2 border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all">
                  <option>Next Screen</option>
                  <option>Open URL</option>
                  <option>Request Permission</option>
                  <option>Complete Onboarding</option>
                </select>
              </div>
            </motion.div>
          )}

          {/* Hint when nothing selected */}
          {!selectedElement && (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
              <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
              <p className="text-xs text-gray-500">Click on any element in the canvas to edit</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CodeEditorView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      {/* Code editor */}
      <div className="bg-gray-900 p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-gray-400 font-mono">onboarding.yml</span>
        </div>
        <pre className="text-sm font-mono leading-relaxed overflow-x-auto text-gray-300">
          <code>
            <span className="text-purple-400">onboarding</span>:
            {'\n  '}<span className="text-blue-400">version</span>: <span className="text-green-400">"1.0"</span>
            {'\n  '}<span className="text-blue-400">screens</span>:
            {'\n    '}- <span className="text-blue-400">id</span>: <span className="text-green-400">welcome</span>
            {'\n      '}<span className="text-blue-400">background</span>:
            {'\n        '}<span className="text-blue-400">gradient</span>: [<span className="text-green-400">"#a78bfa"</span>, <span className="text-green-400">"#f472b6"</span>]
            {'\n      '}<span className="text-blue-400">components</span>:
            {'\n        '}- <span className="text-blue-400">type</span>: <span className="text-orange-400">emoji</span>
            {'\n          '}<span className="text-blue-400">value</span>: <span className="text-green-400">"👋"</span>
            {'\n        '}- <span className="text-blue-400">type</span>: <span className="text-orange-400">text</span>
            {'\n          '}<span className="text-blue-400">value</span>: <span className="text-green-400">"Welcome to App"</span>
            {'\n          '}<span className="text-blue-400">style</span>: <span className="text-orange-400">title</span>
            {'\n        '}- <span className="text-blue-400">type</span>: <span className="text-orange-400">button</span>
            {'\n          '}<span className="text-blue-400">label</span>: <span className="text-green-400">"Get Started"</span>
            {'\n          '}<span className="text-blue-400">action</span>: <span className="text-orange-400">next</span>
            {'\n          '}<span className="text-blue-400">style</span>:
            {'\n            '}<span className="text-blue-400">background</span>: <span className="text-green-400">"#7c3aed"</span>
            {'\n            '}<span className="text-blue-400">textColor</span>: <span className="text-green-400">"#ffffff"</span>
          </code>
        </pre>
      </div>

      {/* Live preview */}
      <div className="bg-gradient-to-br from-gray-50 to-purple-50/30 p-8 flex items-center justify-center">
        <div>
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold mb-4">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Live Preview
            </div>
          </div>
          <div className="aspect-[9/16] w-[240px] bg-white rounded-2xl shadow-2xl border-4 border-gray-900 p-4 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-3 bg-gray-900 rounded-b-xl" />
            <div className="h-full flex flex-col justify-between py-4">
              <div className="text-center space-y-4">
                <div className="text-4xl">👋</div>
                <div className="text-sm font-bold">Welcome to App</div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-semibold">
                  Get Started
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PixelCode() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full text-gray-400">
      <rect x="8" y="16" width="32" height="4" fill="currentColor" opacity="0.3" />
      <rect x="12" y="22" width="24" height="4" fill="currentColor" opacity="0.3" />
      <rect x="12" y="28" width="28" height="4" fill="currentColor" opacity="0.3" />
    </svg>
  )
}

function PixelDrag() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full text-gray-400">
      <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="24" cy="16" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="32" cy="16" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="16" cy="24" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="24" cy="24" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="32" cy="24" r="3" fill="currentColor" opacity="0.3" />
    </svg>
  )
}

