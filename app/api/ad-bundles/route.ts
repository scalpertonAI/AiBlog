import { NextRequest, NextResponse } from 'next/server'

// Future monetization: Brand partnerships and ad bundles
// This API will handle sponsored meme templates and brand partnerships

interface AdBundle {
  id: string
  brandName: string
  campaignName: string
  description: string
  templates: number
  cpm: number // Cost per 1000 impressions
  targetAudience: string[]
  category: string
  active: boolean
  brandLogo?: string
  guidelines: string[]
  payout: {
    perMeme: number
    perShare: number
    bonus: number
  }
}

const mockAdBundles: AdBundle[] = [
  {
    id: 'tech-startup-campaign',
    brandName: 'TechFlow',
    campaignName: 'Startup Culture Roast',
    description: 'Create memes about startup culture featuring our productivity app',
    templates: 10,
    cpm: 25,
    targetAudience: ['developers', 'entrepreneurs', 'gen-z'],
    category: 'Tech',
    active: true,
    brandLogo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
    guidelines: [
      'Must mention productivity or work-life balance',
      'Keep it funny, not preachy',
      'No competitor mentions',
      'Gen Z humor encouraged'
    ],
    payout: {
      perMeme: 5.0,
      perShare: 0.25,
      bonus: 50.0 // Bonus for viral memes (100k+ views)
    }
  },
  {
    id: 'ai-saas-campaign',
    brandName: 'AIWizard',
    campaignName: 'AI Takes Over',
    description: 'Memes about AI replacing jobs (in a funny way)',
    templates: 15,
    cpm: 30,
    targetAudience: ['developers', 'marketers', 'creators'],
    category: 'AI',
    active: true,
    guidelines: [
      'Focus on AI productivity gains',
      'Light-hearted job automation jokes',
      'Showcase AI as helpful, not threatening',
      'Must include #AIWizard hashtag'
    ],
    payout: {
      perMeme: 7.5,
      perShare: 0.30,
      bonus: 100.0
    }
  },
  {
    id: 'energy-drink-campaign',
    brandName: 'CodeFuel',
    campaignName: 'Developer Energy',
    description: 'Memes about coding marathons and energy drinks',
    templates: 8,
    cpm: 20,
    targetAudience: ['developers', 'students', 'gamers'],
    category: 'Lifestyle',
    active: true,
    guidelines: [
      'Coding all-nighters theme',
      'Can show product in meme',
      'Keep it relatable',
      'No health claims'
    ],
    payout: {
      perMeme: 4.0,
      perShare: 0.20,
      bonus: 25.0
    }
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const active = searchParams.get('active')
    const category = searchParams.get('category')

    let filteredBundles = mockAdBundles

    if (active === 'true') {
      filteredBundles = filteredBundles.filter(bundle => bundle.active)
    }

    if (category) {
      filteredBundles = filteredBundles.filter(bundle => bundle.category === category)
    }

    return NextResponse.json({
      success: true,
      bundles: filteredBundles,
      count: filteredBundles.length,
      totalPotentialEarnings: filteredBundles.reduce((sum, b) => sum + b.payout.perMeme, 0)
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch ad bundles' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { bundleId, memeId, userId, analytics } = body

    if (!bundleId || !memeId || !userId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const bundle = mockAdBundles.find(b => b.id === bundleId)

    if (!bundle) {
      return NextResponse.json(
        { success: false, error: 'Bundle not found' },
        { status: 404 }
      )
    }

    if (!bundle.active) {
      return NextResponse.json(
        { success: false, error: 'Campaign is no longer active' },
        { status: 400 }
      )
    }

    // Future: Track engagement and calculate payout
    // const engagement = await db.memeEngagement.findUnique({
    //   where: { memeId }
    // })

    const mockEngagement = {
      views: analytics?.views || 0,
      shares: analytics?.shares || 0,
      likes: analytics?.likes || 0
    }

    let earnings = bundle.payout.perMeme
    earnings += mockEngagement.shares * bundle.payout.perShare

    if (mockEngagement.views >= 100000) {
      earnings += bundle.payout.bonus
    }

    // Future: Process payout
    // await db.earnings.create({
    //   data: { userId, bundleId, memeId, amount: earnings }
    // })

    return NextResponse.json({
      success: true,
      message: 'Meme submitted to campaign',
      earnings: {
        base: bundle.payout.perMeme,
        shareBonus: mockEngagement.shares * bundle.payout.perShare,
        viralBonus: mockEngagement.views >= 100000 ? bundle.payout.bonus : 0,
        total: earnings
      },
      bundle
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to submit meme to campaign' },
      { status: 500 }
    )
  }
}
