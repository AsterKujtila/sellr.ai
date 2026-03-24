"use client"

import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { AppLayout } from '@/components/sellr/app-layout'
import { CreditsRing } from '@/components/sellr/credits-ring'
import { CREDIT_PACKS, type Message, type ChatSession } from '@/lib/types'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const SUGGESTION_PROMPTS = [
  'Give me offer ideas',
  'Write sales copy',
  'Price my product',
  'Build a growth plan',
  'Analyze my audience'
]

export default function ChatPage() {
  const { user, updateUser, updateCredits } = useAuth()
  const searchParams = useSearchParams()
  const chatIdParam = searchParams.get('id')
  
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [chatId, setChatId] = useState<string>('')
  const [chatHistory, setChatHistory] = useState<ChatSession[]>([])
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // Load chat history from localStorage
  useEffect(() => {
    const savedChats = localStorage.getItem('sellr_chats')
    if (savedChats) {
      try {
        setChatHistory(JSON.parse(savedChats))
      } catch {
        setChatHistory([])
      }
    }
  }, [])

  // Load specific chat or create new one
  useEffect(() => {
    if (chatIdParam) {
      const chat = chatHistory.find(c => c.id === chatIdParam)
      if (chat) {
        setChatId(chat.id)
        setMessages(chat.messages)
        return
      }
    }
    // Create new chat
    const newId = `chat_${Date.now()}`
    setChatId(newId)
    setMessages([])
  }, [chatIdParam, chatHistory])

  // Check for quick prompt from dashboard
  useEffect(() => {
    const quickPrompt = sessionStorage.getItem('sellr_quick_prompt')
    if (quickPrompt && messages.length === 0) {
      sessionStorage.removeItem('sellr_quick_prompt')
      handleSend(quickPrompt)
    }
  }, [messages.length])

  // Auto-scroll on new messages
  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }, [input])

  const saveChat = useCallback((msgs: Message[]) => {
    if (msgs.length === 0) return
    
    const title = msgs[0].content.slice(0, 40) + (msgs[0].content.length > 40 ? '...' : '')
    const chat: ChatSession = {
      id: chatId,
      title,
      messages: msgs,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    const existingIndex = chatHistory.findIndex(c => c.id === chatId)
    let updatedHistory: ChatSession[]
    
    if (existingIndex >= 0) {
      updatedHistory = [...chatHistory]
      updatedHistory[existingIndex] = chat
    } else {
      updatedHistory = [chat, ...chatHistory]
    }
    
    // Keep only last 20 chats
    updatedHistory = updatedHistory.slice(0, 20)
    setChatHistory(updatedHistory)
    localStorage.setItem('sellr_chats', JSON.stringify(updatedHistory))
  }, [chatId, chatHistory])

  const handleSend = async (messageText?: string) => {
    const text = messageText || input.trim()
    if (!text || isLoading) return
    
    // Check credits
    if ((user?.credits ?? 0) <= 0 && user?.plan !== 'unlimited') {
      toast.error("You're out of credits")
      return
    }

    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date()
    }

    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput('')
    setIsLoading(true)

    try {
      // Deduct credit
      if (user?.plan !== 'unlimited') {
        updateCredits(-1)
        updateUser({ totalMessagesUsed: (user?.totalMessagesUsed ?? 0) + 1 })
      }

      // Simulate AI response (replace with actual API call)
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const aiResponse = generateMockResponse(text, user)
      
      const assistantMessage: Message = {
        id: `msg_${Date.now()}_ai`,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      }
      
      const finalMessages = [...updatedMessages, assistantMessage]
      setMessages(finalMessages)
      saveChat(finalMessages)
      
    } catch {
      toast.error('Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const startNewChat = () => {
    const newId = `chat_${Date.now()}`
    setChatId(newId)
    setMessages([])
    window.history.pushState({}, '', '/chat')
  }

  const loadChat = (id: string) => {
    const chat = chatHistory.find(c => c.id === id)
    if (chat) {
      setChatId(chat.id)
      setMessages(chat.messages)
      window.history.pushState({}, '', `/chat?id=${id}`)
    }
  }

  const hasCredits = (user?.credits ?? 0) > 0 || user?.plan === 'unlimited'

  return (
    <AppLayout activePage="chat">
      <div className="flex h-[calc(100vh-4rem)] md:h-screen">
        {/* Chat History Sidebar - Desktop only */}
        <div className="hidden lg:flex lg:w-64 lg:flex-col border-r border-border bg-card/50">
          <div className="p-4">
            <button
              onClick={startNewChat}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-foreground text-background rounded-xl font-medium hover:bg-foreground/90 transition-colors"
            >
              <PlusIcon className="w-4 h-4" />
              New Chat
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto px-2">
            <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Recent
            </p>
            {chatHistory.slice(0, 10).map((chat) => (
              <button
                key={chat.id}
                onClick={() => loadChat(chat.id)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg text-sm truncate transition-colors",
                  chat.id === chatId 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {chat.title}
              </button>
            ))}
          </div>

          {/* Credits in sidebar */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3">
              <CreditsRing 
                current={user?.credits ?? 0} 
                max={100}
                size="sm"
                showLabel={false}
              />
              <div>
                <p className="text-sm font-medium">{user?.credits ?? 0} credits</p>
                <Link href="/credits" className="text-xs text-primary hover:underline">
                  Get more
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {messages.length === 0 ? (
            /* Empty State */
            <div className="flex-1 flex flex-col items-center justify-center p-6">
              <h1 className="text-3xl md:text-4xl font-light text-foreground mb-2">
                Hey you
              </h1>
              <p className="text-muted-foreground mb-8 text-center">
                Ask me anything about growing your Whop store
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 max-w-xl">
                {SUGGESTION_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    disabled={!hasCredits}
                    className="px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:bg-muted transition-colors disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Messages */
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex",
                    message.role === 'user' ? "justify-end" : "justify-start"
                  )}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-background font-semibold text-sm">S</span>
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3",
                      message.role === 'user'
                        ? "bg-foreground text-background"
                        : "bg-card border border-border text-foreground"
                    )}
                  >
                    <div className={cn(
                      "prose prose-sm max-w-none",
                      message.role === 'user' && "prose-invert"
                    )}>
                      <MessageContent content={message.content} />
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-background font-semibold text-sm">S</span>
                  </div>
                  <div className="bg-card border border-border rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* No Credits Card */}
              {!hasCredits && (
                <div className="bg-card border border-border rounded-2xl p-6 max-w-lg mx-auto">
                  <h3 className="font-semibold text-foreground mb-2">
                    You&apos;re out of credits
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Purchase more credits to continue chatting
                  </p>
                  <div className="grid gap-3">
                    {CREDIT_PACKS.map((pack) => (
                      <a
                        key={pack.id}
                        href={pack.whopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
                      >
                        <div>
                          <p className="font-medium text-foreground">{pack.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {pack.credits === 'unlimited' ? 'Unlimited' : pack.credits} credits
                          </p>
                        </div>
                        <span className="font-semibold text-primary">{pack.price}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          )}

          {/* Input Bar */}
          <div className="p-4 border-t border-border bg-background">
            <div className="max-w-3xl mx-auto">
              <div className={cn(
                "flex items-end gap-2 bg-card border border-border rounded-2xl p-2",
                !hasCredits && "opacity-50"
              )}>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading || !hasCredits}
                  placeholder={hasCredits ? "Message SELLR..." : "Out of credits"}
                  rows={1}
                  className="flex-1 bg-transparent border-0 outline-none resize-none px-3 py-2 text-foreground placeholder:text-muted-foreground min-h-[44px] max-h-[120px]"
                />
                {input.trim() ? (
                  <button
                    onClick={() => handleSend()}
                    disabled={isLoading || !hasCredits}
                    className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-foreground/90 transition-colors disabled:opacity-50"
                  >
                    <SendIcon className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground">
                    <WaveformIcon className="w-5 h-5" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

function MessageContent({ content }: { content: string }) {
  // Simple markdown-like rendering
  const lines = content.split('\n')
  
  return (
    <>
      {lines.map((line, i) => {
        // Bold text
        line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        
        // Bullet points
        if (line.startsWith('- ') || line.startsWith('• ')) {
          return (
            <li key={i} className="ml-4" dangerouslySetInnerHTML={{ __html: line.slice(2) }} />
          )
        }
        
        // Numbered list
        const numberMatch = line.match(/^(\d+)\.\s(.*)/)
        if (numberMatch) {
          return (
            <li key={i} className="ml-4" dangerouslySetInnerHTML={{ __html: numberMatch[2] }} />
          )
        }
        
        // Code blocks
        if (line.startsWith('```')) {
          return null
        }
        
        // Regular paragraph
        if (line.trim()) {
          return (
            <p key={i} dangerouslySetInnerHTML={{ __html: line }} />
          )
        }
        
        return <br key={i} />
      })}
    </>
  )
}

function generateMockResponse(userMessage: string, user: { whatYouSell?: string; targetAudience?: string } | null): string {
  const context = user?.whatYouSell ? `Based on your store that sells ${user.whatYouSell}` : 'For your Whop store'
  
  if (userMessage.toLowerCase().includes('offer')) {
    return `${context}, here are 5 high-converting offer ideas:\n\n**1. Early Access Bundle**\nOffer exclusive early access to new content + bonus materials for founding members.\n\n**2. Limited-Time Discount**\nCreate urgency with a 48-hour flash sale on your flagship product.\n\n**3. Value Stack**\nBundle your top 3 products at 40% off the individual prices.\n\n**4. VIP Tier**\nLaunch a premium membership with 1-on-1 coaching sessions.\n\n**5. Free Trial + Upsell**\nOffer a 7-day free trial that converts to paid with exclusive bonuses.\n\nWant me to expand on any of these?`
  }
  
  if (userMessage.toLowerCase().includes('copy') || userMessage.toLowerCase().includes('sales')) {
    return `Here's some high-converting sales copy ${context}:\n\n**Headline:**\n"Stop Struggling. Start Selling. Join 500+ entrepreneurs who transformed their business."\n\n**Body:**\nYou've tried everything. The courses. The gurus. The "proven" strategies.\n\nBut you're still stuck at the same revenue month after month.\n\n**Here's what's different:**\n- Step-by-step system (not theory)\n- Real results from real people\n- Direct support when you're stuck\n\n**CTA:**\n"Get Instant Access - Start Your Transformation Today"\n\nWant me to create variations for different platforms?`
  }
  
  if (userMessage.toLowerCase().includes('price') || userMessage.toLowerCase().includes('pricing')) {
    return `Let's build your pricing strategy ${context}:\n\n**Recommended Tier Structure:**\n\n**Tier 1: Starter ($27-47/mo)**\n- Core content access\n- Community access\n- Weekly group calls\n\n**Tier 2: Pro ($97-147/mo)**\n- Everything in Starter\n- Monthly 1-on-1 call\n- Priority support\n- Bonus resources\n\n**Tier 3: VIP ($297-497/mo)**\n- Everything in Pro\n- Weekly 1-on-1 coaching\n- Direct messaging access\n- Custom strategy sessions\n\n**Key Pricing Psychology:**\n- Always show 3 options (anchoring)\n- Highlight the middle tier as "Most Popular"\n- Use charm pricing ($97 vs $100)\n\nWould you like me to help you define the specific value for each tier?`
  }
  
  return `Great question! ${context}, I'd recommend focusing on these key areas:\n\n**1. Audience Understanding**\nBefore anything else, deeply understand who you're serving and their biggest pain points.\n\n**2. Value Proposition**\nClearly articulate what makes your offer unique and valuable.\n\n**3. Consistent Content**\nShow up regularly with valuable content that builds trust.\n\n**4. Social Proof**\nCollect and showcase testimonials and success stories.\n\n**5. Optimized Funnel**\nEnsure your sales process is smooth and conversion-focused.\n\nWhat specific area would you like to dive deeper into?`
}

// Icons
function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}

function WaveformIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 10v4" />
      <path d="M6 6v12" />
      <path d="M10 9v6" />
      <path d="M14 4v16" />
      <path d="M18 7v10" />
      <path d="M22 10v4" />
    </svg>
  )
}
