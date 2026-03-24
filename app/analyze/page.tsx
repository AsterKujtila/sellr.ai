"use client"

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { AppLayout } from '@/components/sellr/app-layout'
import { SellrThinking } from '@/components/sellr/sellr-thinking'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

type AnalysisStatus = 'idle' | 'analyzing' | 'complete'

interface AnalysisResult {
  score: number
  insights: {
    category: string
    title: string
    description: string
    impact: 'high' | 'medium' | 'low'
    estimatedRevenue?: string
  }[]
  strengths: string[]
  weaknesses: string[]
}

const MOCK_ANALYSIS: AnalysisResult = {
  score: 72,
  insights: [
    {
      category: 'Offer Page',
      title: 'Your headline is too vague',
      description: 'Your current headline "Transform Your Business" doesn\'t specify the outcome. Top performers use specific, measurable results.',
      impact: 'high',
      estimatedRevenue: '+$840/mo'
    },
    {
      category: 'Pricing',
      title: 'Missing price anchoring',
      description: 'You\'re not showing the value comparison. Add a "normally $X" crossed out price to increase perceived value.',
      impact: 'high',
      estimatedRevenue: '+$620/mo'
    },
    {
      category: 'Social Proof',
      title: 'Testimonials below the fold',
      description: 'Your best testimonials are buried. Move 2-3 key quotes above your CTA button.',
      impact: 'medium',
      estimatedRevenue: '+$340/mo'
    },
    {
      category: 'CTA',
      title: 'Weak call-to-action',
      description: 'Your CTA says "Sign Up". Try action-oriented text like "Start Growing Today" or "Get Instant Access".',
      impact: 'medium',
      estimatedRevenue: '+$280/mo'
    },
    {
      category: 'Trust',
      title: 'No guarantee visible',
      description: 'Adding a money-back guarantee near your pricing can increase conversions by 15-30%.',
      impact: 'low',
      estimatedRevenue: '+$180/mo'
    }
  ],
  strengths: [
    'Clean, professional design',
    'Mobile-responsive layout',
    'Clear product description',
    'Multiple payment options'
  ],
  weaknesses: [
    'No urgency elements',
    'Missing FAQ section',
    'No comparison with alternatives',
    'Limited social proof'
  ]
}

export default function AnalyzePage() {
  const { user, updateCredits } = useAuth()
  const [storeUrl, setStoreUrl] = useState(user?.storeUrl || '')
  const [status, setStatus] = useState<AnalysisStatus>('idle')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [thinkingMessage, setThinkingMessage] = useState('')

  const handleAnalyze = async () => {
    if (!storeUrl.trim()) {
      toast.error('Please enter a store URL')
      return
    }

    if ((user?.credits ?? 0) < 3 && user?.plan !== 'unlimited') {
      toast.error('You need at least 3 credits to analyze a store')
      return
    }

    setStatus('analyzing')
    setResult(null)

    // Simulate analysis steps
    const steps = [
      'Scanning your store page...',
      'Analyzing offer structure...',
      'Evaluating pricing strategy...',
      'Checking social proof elements...',
      'Reviewing CTA effectiveness...',
      'Generating recommendations...'
    ]

    for (const step of steps) {
      setThinkingMessage(step)
      await new Promise(r => setTimeout(r, 1200))
    }

    // Deduct credits
    if (user?.plan !== 'unlimited') {
      updateCredits(-3)
    }

    setResult(MOCK_ANALYSIS)
    setStatus('complete')
    toast.success('Analysis complete!')
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getImpactBadge = (impact: 'high' | 'medium' | 'low') => {
    const styles = {
      high: 'bg-red-500/10 text-red-500 border-red-500/20',
      medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      low: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
    }
    return styles[impact]
  }

  return (
    <AppLayout activePage="analyze">
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-2">
              <span className="text-primary">■</span>
              Store Analyzer
            </div>
            <h1 className="font-fraunces text-3xl md:text-4xl font-light text-foreground mb-2">
              Analyze your <em className="italic text-primary">Whop store</em>
            </h1>
            <p className="text-muted-foreground">
              Get AI-powered insights and a personalized action plan to maximize conversions.
            </p>
          </div>

          {/* Input Section */}
          {status === 'idle' && (
            <div className="bg-card border border-border rounded-2xl p-6 mb-8">
              <label className="block text-sm font-medium text-foreground mb-2">
                Your Whop Store URL
              </label>
              <div className="flex gap-3">
                <input
                  type="url"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  placeholder="https://whop.com/your-store"
                  className="flex-1 bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
                <button
                  onClick={handleAnalyze}
                  disabled={(user?.credits ?? 0) < 3 && user?.plan !== 'unlimited'}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Analyze (3 credits)
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                You have {user?.credits ?? 0} credits remaining
              </p>
            </div>
          )}

          {/* Analyzing State */}
          {status === 'analyzing' && (
            <div className="bg-card border border-border rounded-2xl p-12 flex flex-col items-center justify-center">
              <SellrThinking 
                message={thinkingMessage}
                variant="default"
                size="lg"
              />
              <p className="text-muted-foreground mt-6 text-center">
                This usually takes about 30 seconds...
              </p>
            </div>
          )}

          {/* Results */}
          {status === 'complete' && result && (
            <div className="space-y-6">
              {/* Score Card */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-foreground">Store Score</h2>
                  <button
                    onClick={() => {
                      setStatus('idle')
                      setResult(null)
                    }}
                    className="text-sm text-primary hover:underline"
                  >
                    Analyze again
                  </button>
                </div>
                
                <div className="flex items-center gap-6">
                  {/* Score Ring */}
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-muted"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeDasharray={`${result.score * 2.51} 251`}
                        strokeLinecap="round"
                        className={getScoreColor(result.score)}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={cn("text-3xl font-bold", getScoreColor(result.score))}>
                        {result.score}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <p className="text-foreground font-medium mb-2">
                      {result.score >= 80 ? 'Great job!' : result.score >= 60 ? 'Room for improvement' : 'Needs attention'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Your store is performing {result.score >= 70 ? 'above' : 'below'} average. 
                      Implementing the insights below could increase your revenue by an estimated 
                      <span className="text-primary font-semibold"> $2,260/month</span>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Insights */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Key Insights
                </h2>
                <div className="space-y-4">
                  {result.insights.map((insight, i) => (
                    <div 
                      key={i}
                      className="p-4 bg-muted/50 rounded-xl border border-border"
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider">
                            {insight.category}
                          </span>
                          <h3 className="font-medium text-foreground">
                            {insight.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "text-xs px-2 py-1 rounded-full border capitalize",
                            getImpactBadge(insight.impact)
                          )}>
                            {insight.impact} impact
                          </span>
                          {insight.estimatedRevenue && (
                            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                              {insight.estimatedRevenue}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {insight.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    Strengths
                  </h2>
                  <ul className="space-y-2">
                    {result.strengths.map((strength, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    Areas to Improve
                  </h2>
                  <ul className="space-y-2">
                    {result.weaknesses.map((weakness, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <XIcon className="w-4 h-4 text-red-500 flex-shrink-0" />
                        {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
                <h3 className="font-semibold text-foreground mb-2">
                  Ready to implement these changes?
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Use SELLR&apos;s Offer Builder to rewrite your copy with these insights built in.
                </p>
                <a
                  href="/offer-builder"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                >
                  Open Offer Builder
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
