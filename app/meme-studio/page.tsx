'use client'

import React, { useState } from 'react'
import { memeTemplates } from '@/data/memeTemplates'
import MemeCanvas from '@/components/MemeStudio/MemeCanvas'
import TemplateSelector from '@/components/MemeStudio/TemplateSelector'
import AICaptionGenerator from '@/components/MemeStudio/AICaptionGenerator'
import ImageUploader from '@/components/MemeStudio/ImageUploader'
import { FiZap, FiImage, FiDownload } from 'react-icons/fi'

export default function MemeStudioPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(memeTemplates[0])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [texts, setTexts] = useState<Record<string, string>>({})
  const [customImage, setCustomImage] = useState('')
  const [activeTab, setActiveTab] = useState<'templates' | 'ai' | 'custom'>('ai')

  const handleTemplateSelect = (template: typeof memeTemplates[0]) => {
    setSelectedTemplate(template)
    setTexts({}) // Reset texts when changing template
  }

  const handleApplyCaptions = (captions: Record<string, string>) => {
    setTexts(captions)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-dark-lighter to-dark py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            Gen Z AI Meme Studio
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Create viral memes with AI-powered captions. No cap, this slaps harder than your entire feed fr fr 🔥
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Canvas */}
          <div className="space-y-6">
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl p-6 border-2 border-primary/20">
              <MemeCanvas
                template={selectedTemplate}
                texts={texts}
                onTextsChange={setTexts}
                backgroundImage={customImage}
              />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-lg p-4 text-center border border-primary/10">
                <div className="text-2xl font-bold gradient-text">8</div>
                <div className="text-xs text-gray-400">Templates</div>
              </div>
              <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-lg p-4 text-center border border-secondary/10">
                <div className="text-2xl font-bold gradient-text">∞</div>
                <div className="text-xs text-gray-400">Possibilities</div>
              </div>
              <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-lg p-4 text-center border border-accent/10">
                <div className="text-2xl font-bold gradient-text">1</div>
                <div className="text-xs text-gray-400">Click Export</div>
              </div>
            </div>
          </div>

          {/* Right Column - Controls */}
          <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="flex gap-2 bg-dark-lighter/50 backdrop-blur-sm rounded-lg p-2">
              <button
                onClick={() => setActiveTab('ai')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'ai'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FiZap />
                AI Captions
              </button>
              <button
                onClick={() => setActiveTab('templates')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'templates'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FiImage />
                Templates
              </button>
              <button
                onClick={() => setActiveTab('custom')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'custom'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FiDownload />
                Custom
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl p-6 border-2 border-primary/20">
              {activeTab === 'ai' && (
                <AICaptionGenerator
                  templateId={selectedTemplate.id}
                  onApplyCaptions={handleApplyCaptions}
                />
              )}

              {activeTab === 'templates' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white">Choose Template</h3>
                  <TemplateSelector
                    templates={memeTemplates}
                    selectedTemplate={selectedTemplate}
                    onSelectTemplate={handleTemplateSelect}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                  />
                </div>
              )}

              {activeTab === 'custom' && (
                <div className="space-y-4">
                  <ImageUploader
                    onImageUpload={setCustomImage}
                    currentImage={customImage}
                  />
                  <div className="pt-4 border-t-2 border-gray-700">
                    <p className="text-sm text-gray-400 mb-4">
                      Upload your own image to create custom memes. Works best with square images!
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-dark rounded-lg">
                        <p className="text-xs text-gray-400 mb-1">Recommended:</p>
                        <p className="text-sm text-white">1080x1080px</p>
                      </div>
                      <div className="p-3 bg-dark rounded-lg">
                        <p className="text-xs text-gray-400 mb-1">Max size:</p>
                        <p className="text-sm text-white">10 MB</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Features List */}
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-primary/20">
              <h3 className="text-lg font-bold text-white mb-4">Coming Soon 🚀</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-300">
                  <span className="text-2xl">📦</span>
                  <span>Premium Meme Packs</span>
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <span className="text-2xl">🤝</span>
                  <span>Ad Bundle Partnerships</span>
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <span className="text-2xl">🎯</span>
                  <span>Direct Social Media Posting</span>
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <span className="text-2xl">🎨</span>
                  <span>Advanced Editing Tools</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            Built with Next.js, Tailwind CSS, and pure vibes ✨
          </p>
        </div>
      </div>
    </div>
  )
}
