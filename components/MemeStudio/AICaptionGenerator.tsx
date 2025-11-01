'use client'

import React, { useState } from 'react'
import { FiZap, FiRefreshCw } from 'react-icons/fi'
import { getAICaptionSuggestions } from '@/data/memeTemplates'

interface AICaptionGeneratorProps {
  templateId: string
  onApplyCaptions: (captions: Record<string, string>) => void
}

export default function AICaptionGenerator({ templateId, onApplyCaptions }: AICaptionGeneratorProps) {
  const [userInput, setUserInput] = useState('')
  const [suggestions, setSuggestions] = useState<Record<string, string>>({})
  const [isGenerating, setIsGenerating] = useState(false)

  const generateCaptions = () => {
    if (!userInput.trim()) {
      alert('Please enter some context for your meme!')
      return
    }

    setIsGenerating(true)

    // Simulate AI processing delay for better UX
    setTimeout(() => {
      const generatedSuggestions = getAICaptionSuggestions(userInput, templateId)
      setSuggestions(generatedSuggestions)
      setIsGenerating(false)
    }, 800)
  }

  const applySuggestions = () => {
    onApplyCaptions(suggestions)
  }

  const examplePrompts = [
    'Make a meme about startup burnout using my tweet',
    'AI replacing developers',
    'Debugging at 3am',
    'Product manager vs engineer priorities',
    'When the code works but you don\'t know why'
  ]

  return (
    <div className="space-y-4 p-6 bg-dark-lighter rounded-lg border-2 border-primary/30">
      <div className="flex items-center gap-2">
        <FiZap className="text-primary text-xl" />
        <h3 className="text-lg font-bold gradient-text">AI Caption Generator</h3>
      </div>

      <p className="text-sm text-gray-300">
        Tell the AI what your meme is about, and it'll auto-generate captions for you. No cap fr fr.
      </p>

      {/* Input Field */}
      <div className="space-y-2">
        <textarea
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="e.g., Make a meme about startup burnout using my tweet..."
          className="w-full px-4 py-3 rounded-lg bg-dark text-white border-2 border-gray-700 focus:border-primary transition-all resize-none"
          rows={3}
        />

        {/* Example Prompts */}
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-gray-400">Try:</span>
          {examplePrompts.slice(0, 3).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => setUserInput(prompt)}
              className="text-xs px-2 py-1 rounded-full bg-dark text-gray-300 hover:bg-gray-700 transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={generateCaptions}
        disabled={isGenerating || !userInput.trim()}
        className="w-full btn-primary py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <FiRefreshCw className="animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <FiZap />
            Generate Captions
          </>
        )}
      </button>

      {/* Suggestions Display */}
      {Object.keys(suggestions).length > 0 && (
        <div className="space-y-3 pt-4 border-t-2 border-gray-700">
          <h4 className="text-sm font-semibold text-white">AI Suggestions:</h4>
          {Object.entries(suggestions).map(([key, value]) => (
            <div key={key} className="p-3 bg-dark rounded-lg">
              <p className="text-xs text-gray-400 capitalize mb-1">{key.replace('-', ' ')}:</p>
              <p className="text-white">{value}</p>
            </div>
          ))}

          <button
            onClick={applySuggestions}
            className="w-full px-4 py-2 bg-secondary hover:bg-secondary/80 text-white rounded-lg font-semibold transition-all"
          >
            Apply These Captions
          </button>
        </div>
      )}
    </div>
  )
}
