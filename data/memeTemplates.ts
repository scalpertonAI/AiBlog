export interface MemeTemplate {
  id: string
  name: string
  category: string
  textAreas: TextArea[]
  image?: string // For pre-made templates
  aspectRatio: string
  popular: boolean
}

export interface TextArea {
  id: string
  placeholder: string
  defaultText?: string
  position: {
    x: number // percentage
    y: number // percentage
  }
  style: {
    fontSize: number
    fontWeight: string
    color: string
    textAlign: 'left' | 'center' | 'right'
    textTransform?: 'uppercase' | 'lowercase' | 'capitalize'
    stroke?: string
    strokeWidth?: number
  }
}

export const memeTemplates: MemeTemplate[] = [
  {
    id: 'drake',
    name: 'Drake Hotline Bling',
    category: 'Reaction',
    aspectRatio: '1:1',
    popular: true,
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80',
    textAreas: [
      {
        id: 'top',
        placeholder: 'Thing you reject...',
        position: { x: 55, y: 25 },
        style: {
          fontSize: 32,
          fontWeight: 'bold',
          color: '#000000',
          textAlign: 'left',
          stroke: '#FFFFFF',
          strokeWidth: 2
        }
      },
      {
        id: 'bottom',
        placeholder: 'Thing you approve...',
        position: { x: 55, y: 75 },
        style: {
          fontSize: 32,
          fontWeight: 'bold',
          color: '#000000',
          textAlign: 'left',
          stroke: '#FFFFFF',
          strokeWidth: 2
        }
      }
    ]
  },
  {
    id: 'distracted-boyfriend',
    name: 'Distracted Boyfriend',
    category: 'Reaction',
    aspectRatio: '16:9',
    popular: true,
    image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800&q=80',
    textAreas: [
      {
        id: 'girlfriend',
        placeholder: 'Current thing',
        position: { x: 75, y: 20 },
        style: {
          fontSize: 24,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          stroke: '#000000',
          strokeWidth: 2
        }
      },
      {
        id: 'other-girl',
        placeholder: 'New shiny thing',
        position: { x: 25, y: 50 },
        style: {
          fontSize: 24,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          stroke: '#000000',
          strokeWidth: 2
        }
      },
      {
        id: 'boyfriend',
        placeholder: 'You',
        position: { x: 50, y: 70 },
        style: {
          fontSize: 24,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          stroke: '#000000',
          strokeWidth: 2
        }
      }
    ]
  },
  {
    id: 'expanding-brain',
    name: 'Expanding Brain',
    category: 'Intelligence',
    aspectRatio: '9:16',
    popular: true,
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
    textAreas: [
      {
        id: 'level1',
        placeholder: 'Small brain take',
        position: { x: 60, y: 15 },
        style: {
          fontSize: 20,
          fontWeight: 'normal',
          color: '#000000',
          textAlign: 'left',
          stroke: '#FFFFFF',
          strokeWidth: 1
        }
      },
      {
        id: 'level2',
        placeholder: 'Medium brain take',
        position: { x: 60, y: 35 },
        style: {
          fontSize: 22,
          fontWeight: 'normal',
          color: '#000000',
          textAlign: 'left',
          stroke: '#FFFFFF',
          strokeWidth: 1
        }
      },
      {
        id: 'level3',
        placeholder: 'Big brain take',
        position: { x: 60, y: 60 },
        style: {
          fontSize: 26,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'left',
          stroke: '#000000',
          strokeWidth: 2
        }
      },
      {
        id: 'level4',
        placeholder: 'Galaxy brain take',
        position: { x: 60, y: 85 },
        style: {
          fontSize: 28,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'left',
          stroke: '#8B5CF6',
          strokeWidth: 3
        }
      }
    ]
  },
  {
    id: 'classic-top-bottom',
    name: 'Classic Meme',
    category: 'Classic',
    aspectRatio: '1:1',
    popular: true,
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80',
    textAreas: [
      {
        id: 'top',
        placeholder: 'TOP TEXT',
        position: { x: 50, y: 10 },
        style: {
          fontSize: 40,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          textTransform: 'uppercase',
          stroke: '#000000',
          strokeWidth: 3
        }
      },
      {
        id: 'bottom',
        placeholder: 'BOTTOM TEXT',
        position: { x: 50, y: 90 },
        style: {
          fontSize: 40,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          textTransform: 'uppercase',
          stroke: '#000000',
          strokeWidth: 3
        }
      }
    ]
  },
  {
    id: 'tweet-style',
    name: 'Tweet Screenshot',
    category: 'Social',
    aspectRatio: '16:9',
    popular: true,
    textAreas: [
      {
        id: 'username',
        placeholder: '@username',
        position: { x: 20, y: 20 },
        style: {
          fontSize: 20,
          fontWeight: 'normal',
          color: '#8B5CF6',
          textAlign: 'left'
        }
      },
      {
        id: 'tweet-text',
        placeholder: 'Your viral tweet here...',
        position: { x: 20, y: 35 },
        style: {
          fontSize: 28,
          fontWeight: 'normal',
          color: '#F1F5F9',
          textAlign: 'left'
        }
      },
      {
        id: 'stats',
        placeholder: '420K likes • 69K retweets',
        position: { x: 20, y: 80 },
        style: {
          fontSize: 16,
          fontWeight: 'normal',
          color: '#94A3B8',
          textAlign: 'left'
        }
      }
    ]
  },
  {
    id: 'startup-burnout',
    name: 'Startup Burnout',
    category: 'Work',
    aspectRatio: '1:1',
    popular: true,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80',
    textAreas: [
      {
        id: 'top',
        placeholder: 'Me at 9am: "Today will be productive"',
        position: { x: 50, y: 15 },
        style: {
          fontSize: 28,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          stroke: '#000000',
          strokeWidth: 2
        }
      },
      {
        id: 'bottom',
        placeholder: 'Me at 3am: *debugging production*',
        position: { x: 50, y: 85 },
        style: {
          fontSize: 28,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          stroke: '#000000',
          strokeWidth: 2
        }
      }
    ]
  },
  {
    id: 'two-buttons',
    name: 'Two Buttons',
    category: 'Decision',
    aspectRatio: '1:1',
    popular: false,
    image: 'https://images.unsplash.com/photo-1528747045269-390fe33c19f2?w=800&q=80',
    textAreas: [
      {
        id: 'button1',
        placeholder: 'Option A',
        position: { x: 30, y: 40 },
        style: {
          fontSize: 24,
          fontWeight: 'bold',
          color: '#000000',
          textAlign: 'center',
          stroke: '#FFFFFF',
          strokeWidth: 2
        }
      },
      {
        id: 'button2',
        placeholder: 'Option B',
        position: { x: 70, y: 40 },
        style: {
          fontSize: 24,
          fontWeight: 'bold',
          color: '#000000',
          textAlign: 'center',
          stroke: '#FFFFFF',
          strokeWidth: 2
        }
      },
      {
        id: 'person',
        placeholder: 'Sweating person',
        position: { x: 50, y: 75 },
        style: {
          fontSize: 20,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          stroke: '#000000',
          strokeWidth: 2
        }
      }
    ]
  },
  {
    id: 'blank-canvas',
    name: 'Blank Canvas',
    category: 'Custom',
    aspectRatio: '1:1',
    popular: false,
    textAreas: [
      {
        id: 'main',
        placeholder: 'Add your text here...',
        position: { x: 50, y: 50 },
        style: {
          fontSize: 32,
          fontWeight: 'bold',
          color: '#FFFFFF',
          textAlign: 'center',
          stroke: '#000000',
          strokeWidth: 2
        }
      }
    ]
  }
]

export const memeCategories = [
  'All',
  'Reaction',
  'Intelligence',
  'Classic',
  'Social',
  'Work',
  'Decision',
  'Custom'
]

// AI-powered caption suggestions based on context
export const getAICaptionSuggestions = (context: string, templateId: string): Record<string, string> => {
  const contextLower = context.toLowerCase()

  // Startup burnout suggestions
  if (contextLower.includes('burnout') || contextLower.includes('startup') || contextLower.includes('tired')) {
    return {
      top: 'Me: "I\'ll have work-life balance this time"',
      bottom: 'Also me: *debugging at 4am with Red Bull IV*',
      'tweet-text': 'startup culture be like: "we\'re a family!" *proceeds to make you work 80 hour weeks for equity that\'s worth nothing*'
    }
  }

  // AI-related suggestions
  if (contextLower.includes('ai') || contextLower.includes('chatgpt') || contextLower.includes('gpt')) {
    return {
      top: 'Developers in 2020',
      bottom: 'Developers asking ChatGPT to write code in 2024',
      'tweet-text': 'me: *asks ChatGPT to debug my code*\nchatgpt: *writes better version than I ever could*\nme: so... do I even need to exist anymore?'
    }
  }

  // Coding suggestions
  if (contextLower.includes('code') || contextLower.includes('programming') || contextLower.includes('debug')) {
    return {
      top: 'Reading the documentation',
      bottom: 'Copying from StackOverflow until it works',
      'tweet-text': 'that moment when you delete a semicolon and your entire codebase starts working'
    }
  }

  // Default suggestions
  return {
    top: 'When someone says',
    bottom: 'But you know the truth',
    'tweet-text': 'this is the tweet that will change everything',
    main: 'No cap, this is bussin fr fr'
  }
}
