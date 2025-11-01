import { NextRequest, NextResponse } from 'next/server'

// Future: This will connect to a database and payment processor
// For now, it's a mock implementation showing the planned structure

interface MemePack {
  id: string
  name: string
  description: string
  templates: number
  price: number
  currency: string
  category: string
  popular: boolean
  previewImages: string[]
  features: string[]
}

const mockMemePacks: MemePack[] = [
  {
    id: 'startup-pack',
    name: 'Startup Hustle Pack',
    description: 'Perfect for roasting startup culture and tech bro vibes',
    templates: 25,
    price: 9.99,
    currency: 'USD',
    category: 'Work',
    popular: true,
    previewImages: [
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300',
      'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300'
    ],
    features: [
      '25 startup-themed templates',
      'Burnout culture memes',
      'VC pitch parodies',
      'Product launch fails'
    ]
  },
  {
    id: 'ai-pack',
    name: 'AI Overlord Pack',
    description: 'When ChatGPT is doing your job better than you',
    templates: 30,
    price: 12.99,
    currency: 'USD',
    category: 'AI',
    popular: true,
    previewImages: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300',
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=300'
    ],
    features: [
      '30 AI-themed templates',
      'ChatGPT fails',
      'AI art roasts',
      'Robot uprising memes'
    ]
  },
  {
    id: 'genz-pack',
    name: 'Gen Z Slang Pack',
    description: 'No cap, this pack slaps fr fr',
    templates: 20,
    price: 7.99,
    currency: 'USD',
    category: 'Culture',
    popular: false,
    previewImages: [
      'https://images.unsplash.com/photo-1528747045269-390fe33c19f2?w=300'
    ],
    features: [
      '20 Gen Z culture templates',
      'Slang dictionary included',
      'TikTok trend formats',
      'Zoomer humor'
    ]
  },
  {
    id: 'premium-bundle',
    name: 'Premium Everything Bundle',
    description: 'All packs + exclusive templates + monthly updates',
    templates: 100,
    price: 29.99,
    currency: 'USD',
    category: 'Bundle',
    popular: true,
    previewImages: [
      'https://images.unsplash.com/photo-1618044733300-9472054094ee?w=300'
    ],
    features: [
      'All current packs',
      'Exclusive templates',
      'Monthly new packs',
      'Priority support',
      'Commercial license'
    ]
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const popular = searchParams.get('popular')

    let filteredPacks = mockMemePacks

    if (category) {
      filteredPacks = filteredPacks.filter(pack => pack.category === category)
    }

    if (popular === 'true') {
      filteredPacks = filteredPacks.filter(pack => pack.popular)
    }

    return NextResponse.json({
      success: true,
      packs: filteredPacks,
      count: filteredPacks.length
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch meme packs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { packId, userId, paymentMethod } = body

    if (!packId || !userId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const pack = mockMemePacks.find(p => p.id === packId)

    if (!pack) {
      return NextResponse.json(
        { success: false, error: 'Pack not found' },
        { status: 404 }
      )
    }

    // Future: Process payment with Stripe/PayPal
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: pack.price * 100,
    //   currency: pack.currency.toLowerCase(),
    //   metadata: { packId, userId }
    // })

    // Future: Save purchase to database
    // await db.purchases.create({
    //   data: { userId, packId, amount: pack.price, status: 'completed' }
    // })

    return NextResponse.json({
      success: true,
      message: 'Purchase successful (mock)',
      pack,
      // paymentIntent: paymentIntent.client_secret
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process purchase' },
      { status: 500 }
    )
  }
}
