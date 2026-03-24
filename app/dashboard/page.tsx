"use client"

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { AppLayout } from '@/components/sellr/app-layout'
import { CreditsRing } from '@/components/sellr/credits-ring'
import { QUICK_ACTIONS } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()
  
  const firstName = user?.name?.split(' ')[0] || 'there'
  const isLowCredits = (user?.credits ?? 0) < 10
  const isNoCredits = (user?.credits ?? 0) === 0
  
  // Get recent chats from localStorage
  const getRecentChats = () => {
    if (typeof window === 'undefined') return []
    try {
      const chats = localStorage.getItem('sellr_chats')
      if (!chats) return []
      const parsed = JSON.parse(chats)
      return parsed.slice(0, 5)
    } catch {
      return []
    }
  }
  
  const recentChats = getRecentChats()

  const handleQuickAction = (prompt: string) => {
    // Store the prompt and navigate to chat
    sessionStorage.setItem('sellr_quick_prompt', prompt)
    router.push('/chat')
  }

  return (
    <AppLayout activePage="dashboard">
      <div className="p-6 md:p-8 max-w-5xl mx-auto">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-light text-foreground">
            Hey {firstName}
          </h1>
          <p className="text-muted-foreground mt-1">
            What do you want to work on today?
          </p>
        </div>

        {/* Credits Banner */}
        <div 
          className={cn(
            "rounded-2xl border p-5 mb-8 transition-colors",
            isNoCredits 
              ? "bg-destructive/10 border-destructive/30" 
              : isLowCredits 
                ? "bg-amber-50 border-amber-200" 
                : "bg-card border-border"
          )}
        >
          <div className="flex items-center gap-4">
            <CreditsRing 
              current={user?.credits ?? 0} 
              max={user?.plan === 'unlimited' ? 999 : 100}
              size="sm"
              showLabel={false}
            />
            <div className="flex-1">
              <p className="font-medium text-foreground">
                {user?.credits ?? 0} credits remaining
              </p>
              <p className="text-sm text-muted-foreground">
                {isNoCredits 
                  ? "You're out of credits" 
                  : isLowCredits 
                    ? "Running low on credits" 
                    : `${user?.totalMessagesUsed ?? 0} messages sent`}
              </p>
            </div>
            {(isNoCredits || isLowCredits) && (
              <Link
                href="/credits"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Buy more credits
              </Link>
            )}
          </div>
          {/* Progress bar */}
          <div className="mt-4 h-2 bg-border rounded-full overflow-hidden">
            <div 
              className={cn(
                "h-full rounded-full transition-all duration-500",
                isNoCredits 
                  ? "bg-destructive" 
                  : isLowCredits 
                    ? "bg-amber-500" 
                    : "bg-primary"
              )}
              style={{ 
                width: `${Math.min(((user?.credits ?? 0) / 100) * 100, 100)}%` 
              }}
            />
          </div>
        </div>

        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action.prompt)}
                className="bg-card hover:bg-card/80 border border-border rounded-2xl p-4 text-left transition-all hover:shadow-md hover:-translate-y-0.5 group"
              >
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", action.color)}>
                  <ActionIcon icon={action.icon} className="w-5 h-5 text-foreground/80" />
                </div>
                <h3 className="font-medium text-foreground text-sm mb-1">
                  {action.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {action.subtitle}
                </p>
                <div className="mt-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowIcon className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Chats */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Chats
            </h2>
            <Link
              href="/chat"
              className="text-sm text-primary hover:underline"
            >
              Start new chat
            </Link>
          </div>
          
          {recentChats.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-8 text-center">
              <p className="text-muted-foreground mb-4">
                No conversations yet
              </p>
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
              >
                Start chatting
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {recentChats.map((chat: { id: string; title: string; updatedAt: string }) => (
                <Link
                  key={chat.id}
                  href={`/chat?id=${chat.id}`}
                  className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:bg-card/80 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">
                      {chat.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(chat.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <ArrowIcon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  )
}

function ActionIcon({ icon, className }: { icon: string; className?: string }) {
  switch (icon) {
    case 'lightbulb':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6" />
          <path d="M10 22h4" />
        </svg>
      )
    case 'pencil':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          <path d="m15 5 4 4" />
        </svg>
      )
    case 'dollar':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" x2="12" y1="2" y2="22" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      )
    case 'chart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      )
    case 'target':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    case 'rocket':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      )
    default:
      return null
  }
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
