"use client"

export interface User {
  uid: string
  name: string
  email: string
  photo: string | null
  provider: 'google' | 'whop'
  credits: number
  totalMessagesUsed: number
  plan: 'free' | 'starter' | 'pro' | 'unlimited'
  storeUrl: string
  whatYouSell: string
  targetAudience: string
  personality: 'professional' | 'balanced' | 'direct'
  responseLength: 'short' | 'medium' | 'detailed'
  alwaysIncludeActions: boolean
  createdAt: Date
  memberSince: Date
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface ChatSession {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface Transaction {
  id: string
  date: Date
  description: string
  credits: number
  type: 'added' | 'used'
}

export interface CreditPack {
  id: string
  name: string
  credits: number | 'unlimited'
  price: string
  priceValue: number
  features: string[]
  popular?: boolean
  whopUrl: string
}

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: 'starter',
    name: 'Starter',
    credits: 100,
    price: '$9',
    priceValue: 9,
    features: [
      '100 AI conversations',
      'Offer & copy generation',
      'Basic analytics'
    ],
    whopUrl: 'https://whop.com/sellr-starter'
  },
  {
    id: 'pro',
    name: 'Pro',
    credits: 500,
    price: '$29',
    priceValue: 29,
    features: [
      '500 AI conversations',
      'Everything in Starter',
      'Priority support'
    ],
    popular: true,
    whopUrl: 'https://whop.com/sellr-pro'
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    credits: 'unlimited',
    price: '$49/mo',
    priceValue: 49,
    features: [
      'Unlimited AI conversations',
      'Everything in Pro',
      'Early access to new features'
    ],
    whopUrl: 'https://whop.com/sellr-unlimited'
  }
]

export const QUICK_ACTIONS = [
  {
    id: 'offer-ideas',
    icon: 'lightbulb',
    title: 'Generate Offer Ideas',
    subtitle: 'Get creative offer suggestions',
    prompt: 'Give me 5 high-converting offer ideas for my Whop store',
    color: 'bg-amber-100'
  },
  {
    id: 'sales-copy',
    icon: 'pencil',
    title: 'Write Sales Copy',
    subtitle: 'Craft compelling copy',
    prompt: 'Write high-converting sales copy for my Whop product',
    color: 'bg-blue-100'
  },
  {
    id: 'pricing',
    icon: 'dollar',
    title: 'Pricing Strategy',
    subtitle: 'Optimize your pricing',
    prompt: 'Help me build the perfect pricing strategy for my Whop store',
    color: 'bg-green-100'
  },
  {
    id: 'growth',
    icon: 'chart',
    title: 'Growth Plan',
    subtitle: 'Scale your business',
    prompt: 'Create a detailed weekly growth plan for my Whop community',
    color: 'bg-purple-100'
  },
  {
    id: 'audience',
    icon: 'target',
    title: 'Audience Analysis',
    subtitle: 'Know your customers',
    prompt: 'Analyze my target audience and map their pain points and buying triggers',
    color: 'bg-rose-100'
  },
  {
    id: 'launch',
    icon: 'rocket',
    title: 'Launch Sequence',
    subtitle: 'Plan your launch',
    prompt: 'Build a complete product launch sequence for my new Whop product',
    color: 'bg-orange-100'
  }
]
