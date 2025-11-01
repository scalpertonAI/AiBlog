'use client'

import React, { useRef, useEffect, useState } from 'react'
import { MemeTemplate } from '@/data/memeTemplates'
import html2canvas from 'html2canvas'

interface MemeCanvasProps {
  template: MemeTemplate
  texts: Record<string, string>
  onTextsChange: (texts: Record<string, string>) => void
  backgroundImage?: string
}

export default function MemeCanvas({ template, texts, onTextsChange, backgroundImage }: MemeCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [selectedTextId, setSelectedTextId] = useState<string | null>(null)
  const [canvasSize, setCanvasSize] = useState({ width: 600, height: 600 })

  useEffect(() => {
    // Calculate canvas size based on aspect ratio
    const [width, height] = template.aspectRatio.split(':').map(Number)
    const maxWidth = 600
    const calculatedHeight = (maxWidth * height) / width
    setCanvasSize({ width: maxWidth, height: calculatedHeight })
  }, [template.aspectRatio])

  const handleTextChange = (textId: string, value: string) => {
    onTextsChange({
      ...texts,
      [textId]: value
    })
  }

  const exportMeme = async () => {
    if (!canvasRef.current) return

    try {
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: null,
        scale: 2, // Higher quality export
        logging: false,
        useCORS: true
      })

      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (!blob) return
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.download = `meme-${template.id}-${Date.now()}.png`
        link.href = url
        link.click()
        URL.revokeObjectURL(url)
      })
    } catch (error) {
      console.error('Export failed:', error)
      alert('Failed to export meme. Please try again.')
    }
  }

  return (
    <div className="space-y-4">
      {/* Canvas Container */}
      <div className="relative mx-auto" style={{ width: canvasSize.width }}>
        <div
          ref={canvasRef}
          className="relative overflow-hidden rounded-lg shadow-2xl"
          style={{
            width: canvasSize.width,
            height: canvasSize.height,
            backgroundImage: backgroundImage || template.image
              ? `url(${backgroundImage || template.image})`
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {/* Text Overlays */}
          {template.textAreas.map((textArea) => (
            <div
              key={textArea.id}
              className="absolute cursor-move transition-all"
              style={{
                left: `${textArea.position.x}%`,
                top: `${textArea.position.y}%`,
                transform: 'translate(-50%, -50%)',
                maxWidth: '80%'
              }}
              onClick={() => setSelectedTextId(textArea.id)}
            >
              <div
                className="whitespace-pre-wrap break-words"
                style={{
                  fontSize: `${textArea.style.fontSize}px`,
                  fontWeight: textArea.style.fontWeight,
                  color: textArea.style.color,
                  textAlign: textArea.style.textAlign,
                  textTransform: textArea.style.textTransform,
                  textShadow: textArea.style.stroke
                    ? `${textArea.style.strokeWidth}px ${textArea.style.strokeWidth}px 0 ${textArea.style.stroke},
                       -${textArea.style.strokeWidth}px -${textArea.style.strokeWidth}px 0 ${textArea.style.stroke},
                       ${textArea.style.strokeWidth}px -${textArea.style.strokeWidth}px 0 ${textArea.style.stroke},
                       -${textArea.style.strokeWidth}px ${textArea.style.strokeWidth}px 0 ${textArea.style.stroke}`
                    : 'none',
                  fontFamily: 'Impact, Arial Black, sans-serif',
                  letterSpacing: '0.5px',
                  lineHeight: '1.2',
                  padding: '4px 8px'
                }}
              >
                {texts[textArea.id] || textArea.placeholder}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Text Input Controls */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white">Edit Text</h3>
        {template.textAreas.map((textArea) => (
          <div key={textArea.id} className="space-y-1">
            <label className="text-sm text-gray-300 capitalize">
              {textArea.id.replace('-', ' ')}
            </label>
            <textarea
              value={texts[textArea.id] || ''}
              onChange={(e) => handleTextChange(textArea.id, e.target.value)}
              placeholder={textArea.placeholder}
              className={`w-full px-4 py-2 rounded-lg bg-dark-lighter text-white border-2 transition-all resize-none ${
                selectedTextId === textArea.id
                  ? 'border-primary'
                  : 'border-gray-700 focus:border-primary'
              }`}
              rows={2}
              onFocus={() => setSelectedTextId(textArea.id)}
            />
          </div>
        ))}
      </div>

      {/* Export Button */}
      <button
        onClick={exportMeme}
        className="btn-primary w-full py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
      >
        Export Meme
      </button>
    </div>
  )
}
