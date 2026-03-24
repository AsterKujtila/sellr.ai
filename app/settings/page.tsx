"use client"

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { AppLayout } from '@/components/sellr/app-layout'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

type Personality = 'professional' | 'balanced' | 'direct'
type ResponseLength = 'short' | 'medium' | 'detailed'
type Theme = 'light' | 'dark' | 'system'

export default function SettingsPage() {
  const { user, updateUser, signOut } = useAuth()
  
  const [personality, setPersonality] = useState<Personality>(user?.personality ?? 'balanced')
  const [responseLength, setResponseLength] = useState<ResponseLength>(user?.responseLength ?? 'medium')
  const [alwaysIncludeActions, setAlwaysIncludeActions] = useState(user?.alwaysIncludeActions ?? true)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [weeklyTips, setWeeklyTips] = useState(true)
  const [creditWarnings, setCreditWarnings] = useState(true)
  const [theme, setTheme] = useState<Theme>('light')
  const [hasChanges, setHasChanges] = useState(false)

  const handleChange = () => {
    setHasChanges(true)
  }

  const handleSave = () => {
    updateUser({
      personality,
      responseLength,
      alwaysIncludeActions
    })
    setHasChanges(false)
    toast.success('Settings saved')
  }

  const handleSignOutAll = () => {
    signOut()
    toast.success('Signed out of all devices')
  }

  return (
    <AppLayout activePage="settings">
      <div className="p-6 md:p-8 max-w-3xl mx-auto pb-24 md:pb-8">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">
          Settings
        </h1>

        {/* AI Behavior */}
        <section className="bg-card border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            AI Behavior
          </h2>
          
          <div className="space-y-6">
            {/* Personality */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                SELLR&apos;s personality
              </label>
              <div className="flex flex-wrap gap-2">
                {(['professional', 'balanced', 'direct'] as Personality[]).map((option) => (
                  <button
                    key={option}
                    onClick={() => { setPersonality(option); handleChange() }}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize",
                      personality === option
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    {option === 'direct' ? 'Direct & Blunt' : option}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Response Length */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Response length
              </label>
              <div className="flex flex-wrap gap-2">
                {(['short', 'medium', 'detailed'] as ResponseLength[]).map((option) => (
                  <button
                    key={option}
                    onClick={() => { setResponseLength(option); handleChange() }}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize",
                      responseLength === option
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Action Items Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Always include action items
                </p>
                <p className="text-xs text-muted-foreground">
                  SELLR will add clear next steps to every response
                </p>
              </div>
              <Toggle 
                checked={alwaysIncludeActions} 
                onChange={(v) => { setAlwaysIncludeActions(v); handleChange() }} 
              />
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-card border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Notifications
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Email notifications
                </p>
                <p className="text-xs text-muted-foreground">
                  Receive updates about your account
                </p>
              </div>
              <Toggle 
                checked={emailNotifications} 
                onChange={setEmailNotifications} 
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Weekly growth tips
                </p>
                <p className="text-xs text-muted-foreground">
                  Get actionable tips to grow your Whop store
                </p>
              </div>
              <Toggle 
                checked={weeklyTips} 
                onChange={setWeeklyTips} 
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Credit low warnings
                </p>
                <p className="text-xs text-muted-foreground">
                  Get notified when credits are running low
                </p>
              </div>
              <Toggle 
                checked={creditWarnings} 
                onChange={setCreditWarnings} 
              />
            </div>
          </div>
        </section>

        {/* Account */}
        <section className="bg-card border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Account
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Connected provider
                </p>
                <p className="text-xs text-muted-foreground">
                  {user?.provider === 'google' ? 'Google Account' : 'Whop Account'}
                </p>
              </div>
              <span className={cn(
                "px-3 py-1 rounded-full text-xs font-medium",
                user?.provider === 'google' 
                  ? "bg-blue-100 text-blue-700" 
                  : "bg-purple-100 text-purple-700"
              )}>
                {user?.provider === 'google' ? 'Google' : 'Whop'}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Change email
                </p>
                <p className="text-xs text-muted-foreground">
                  Managed by {user?.provider === 'google' ? 'Google' : 'Whop'}
                </p>
              </div>
              <Button 
                variant="ghost" 
                disabled
                className="text-muted-foreground"
              >
                Change
              </Button>
            </div>
            
            <div className="pt-2">
              <Button 
                variant="outline"
                onClick={handleSignOutAll}
                className="rounded-full"
              >
                Sign out of all devices
              </Button>
            </div>
          </div>
        </section>

        {/* Appearance */}
        <section className="bg-card border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Appearance
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Theme
              </label>
              <div className="flex flex-wrap gap-2">
                {(['light', 'dark', 'system'] as Theme[]).map((option) => (
                  <button
                    key={option}
                    onClick={() => setTheme(option)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize",
                      theme === option
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Language
                </p>
                <p className="text-xs text-muted-foreground">
                  More languages coming soon
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                English
              </span>
            </div>
          </div>
        </section>

        {/* Save Button - Sticky on mobile */}
        {hasChanges && (
          <div className="fixed bottom-20 md:bottom-0 left-0 right-0 md:relative p-4 md:p-0 bg-background md:bg-transparent border-t md:border-0 border-border">
            <div className="max-w-3xl mx-auto md:pl-60">
              <Button 
                onClick={handleSave}
                className="w-full md:w-auto rounded-full"
              >
                Save settings
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
        checked ? "bg-primary" : "bg-muted"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-background transition-transform",
          checked ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  )
}
