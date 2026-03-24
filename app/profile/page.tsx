"use client"

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { AppLayout } from '@/components/sellr/app-layout'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function ProfilePage() {
  const { user, updateUser, signOut } = useAuth()
  
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user?.name ?? '')
  const [whatYouSell, setWhatYouSell] = useState(user?.whatYouSell ?? '')
  const [targetAudience, setTargetAudience] = useState(user?.targetAudience ?? '')
  const [storeUrl, setStoreUrl] = useState(user?.storeUrl ?? '')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  
  const initials = user?.name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U'

  const handleSave = () => {
    updateUser({
      name,
      whatYouSell,
      targetAudience,
      storeUrl
    })
    setIsEditing(false)
    toast.success('Changes saved')
  }

  const handleCancel = () => {
    setName(user?.name ?? '')
    setWhatYouSell(user?.whatYouSell ?? '')
    setTargetAudience(user?.targetAudience ?? '')
    setStoreUrl(user?.storeUrl ?? '')
    setIsEditing(false)
  }

  const handleDeleteAccount = () => {
    signOut()
    toast.success('Account deleted')
  }

  return (
    <AppLayout activePage="profile">
      <div className="p-6 md:p-8 max-w-3xl mx-auto">
        {/* Profile Header Card */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-foreground flex items-center justify-center text-background text-2xl font-semibold">
              {user?.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={user.photo} 
                  alt={user.name} 
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            
            <div className="flex-1 text-center sm:text-left">
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="text-2xl font-semibold text-foreground bg-muted rounded-xl px-4 py-2 w-full sm:w-auto border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              ) : (
                <h1 className="text-2xl font-semibold text-foreground">
                  {user?.name}
                </h1>
              )}
              
              <p className="text-muted-foreground mt-1">
                {user?.email}
              </p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3">
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium",
                  user?.provider === 'google' 
                    ? "bg-blue-100 text-blue-700" 
                    : "bg-purple-100 text-purple-700"
                )}>
                  {user?.provider === 'google' ? 'Google' : 'Whop'}
                </span>
                
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {user?.credits} credits
                </span>
                
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground capitalize">
                  {user?.plan} plan
                </span>
              </div>
            </div>
            
            {!isEditing && (
              <Button 
                variant="outline" 
                onClick={() => setIsEditing(true)}
                className="rounded-full"
              >
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        {/* Edit Profile Form */}
        {isEditing && (
          <div className="bg-card border border-border rounded-2xl p-6 mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Edit Profile
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  What do you sell on Whop?
                </label>
                <textarea
                  value={whatYouSell}
                  onChange={(e) => setWhatYouSell(e.target.value)}
                  placeholder="e.g., Online courses about fitness, Discord community for traders..."
                  rows={3}
                  className="w-full bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  This helps SELLR give you personalized advice
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Who is your target audience?
                </label>
                <textarea
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="e.g., Beginner traders aged 25-40 looking to learn day trading..."
                  rows={3}
                  className="w-full bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Whop store URL
                </label>
                <input
                  type="url"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  placeholder="https://whop.com/your-store"
                  className="w-full bg-muted rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="flex gap-3 pt-2">
                <Button 
                  onClick={handleSave}
                  className="rounded-full"
                >
                  Save changes
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={handleCancel}
                  className="rounded-full"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-card border border-border rounded-2xl p-4">
            <p className="text-2xl font-bold text-foreground">
              {user?.totalMessagesUsed ?? 0}
            </p>
            <p className="text-sm text-muted-foreground">
              Messages sent
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-4">
            <p className="text-2xl font-bold text-foreground">
              {user?.credits ?? 0}
            </p>
            <p className="text-sm text-muted-foreground">
              Credits used
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-4">
            <p className="text-2xl font-bold text-foreground">
              {user?.memberSince 
                ? new Date(user.memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                : 'N/A'
              }
            </p>
            <p className="text-sm text-muted-foreground">
              Member since
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-4">
            <p className="text-2xl font-bold text-foreground capitalize">
              {user?.plan ?? 'Free'}
            </p>
            <p className="text-sm text-muted-foreground">
              Current plan
            </p>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-card border border-destructive/30 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-destructive mb-2">
            Danger Zone
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <Button 
            variant="outline"
            onClick={() => setShowDeleteModal(true)}
            className="rounded-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            Delete Account
          </Button>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
            <div className="bg-background rounded-2xl p-6 max-w-sm w-full shadow-xl">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Delete Account?
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                This action cannot be undone. All your data will be permanently deleted.
              </p>
              <div className="flex gap-3">
                <Button 
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  className="flex-1 rounded-full"
                >
                  Delete
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 rounded-full"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
