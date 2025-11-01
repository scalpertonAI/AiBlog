'use client'

import React from 'react'
import { MemeTemplate, memeCategories } from '@/data/memeTemplates'
import { FiStar } from 'react-icons/fi'

interface TemplateSelectorProps {
  templates: MemeTemplate[]
  selectedTemplate: MemeTemplate
  onSelectTemplate: (template: MemeTemplate) => void
  selectedCategory: string
  onSelectCategory: (category: string) => void
}

export default function TemplateSelector({
  templates,
  selectedTemplate,
  onSelectTemplate,
  selectedCategory,
  onSelectCategory
}: TemplateSelectorProps) {
  const filteredTemplates = selectedCategory === 'All'
    ? templates
    : templates.filter(t => t.category === selectedCategory)

  return (
    <div className="space-y-4">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {memeCategories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                : 'bg-dark-lighter text-gray-300 hover:bg-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`relative cursor-pointer rounded-lg overflow-hidden transition-all card-hover ${
              selectedTemplate.id === template.id
                ? 'ring-4 ring-primary shadow-2xl'
                : 'hover:shadow-xl'
            }`}
          >
            {/* Template Preview */}
            <div
              className="aspect-square bg-gradient-to-br from-dark to-dark-lighter flex items-center justify-center"
              style={{
                backgroundImage: template.image ? `url(${template.image})` : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {!template.image && (
                <div className="text-center p-4">
                  <div className="text-4xl mb-2">🎨</div>
                  <p className="text-sm text-gray-300">{template.name}</p>
                </div>
              )}
            </div>

            {/* Template Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold text-sm">{template.name}</h3>
                {template.popular && (
                  <FiStar className="text-yellow-400 fill-yellow-400" />
                )}
              </div>
              <p className="text-xs text-gray-300">{template.category}</p>
            </div>

            {/* Selected Indicator */}
            {selectedTemplate.id === template.id && (
              <div className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
                Selected
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
