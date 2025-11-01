'use client'

import React, { useRef, useState } from 'react'
import { FiUpload, FiImage, FiX } from 'react-icons/fi'

interface ImageUploaderProps {
  onImageUpload: (imageUrl: string) => void
  currentImage?: string
}

export default function ImageUploader({ onImageUpload, currentImage }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageUpload(e.target.result as string)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const clearImage = () => {
    onImageUpload('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white flex items-center gap-2">
        <FiImage className="text-accent" />
        Custom Image (Optional)
      </h3>

      {/* Drag & Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-lg p-6 cursor-pointer transition-all ${
          isDragging
            ? 'border-primary bg-primary/10'
            : 'border-gray-700 hover:border-primary/50 hover:bg-dark-lighter'
        }`}
      >
        {currentImage ? (
          <div className="relative">
            <img
              src={currentImage}
              alt="Uploaded"
              className="w-full h-32 object-cover rounded-lg"
            />
            <button
              onClick={(e) => {
                e.stopPropagation()
                clearImage()
              }}
              className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-all"
            >
              <FiX />
            </button>
          </div>
        ) : (
          <div className="text-center">
            <FiUpload className="mx-auto text-4xl text-gray-500 mb-2" />
            <p className="text-gray-300 text-sm">
              Click or drag & drop your image here
            </p>
            <p className="text-gray-500 text-xs mt-1">
              PNG, JPG, GIF up to 10MB
            </p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          className="hidden"
        />
      </div>
    </div>
  )
}
