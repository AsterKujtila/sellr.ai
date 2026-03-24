"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { AppSidebar, type PageId } from './app-sidebar'
import { BottomTabBar } from './bottom-tab-bar'
import { Skeleton } from '@/components/ui/skeleton'

interface AppLayoutProps {
  children: React.ReactNode
  activePage: PageId
}

export function AppLayout({ children, activePage }: AppLayoutProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="space-y-4 w-full max-w-sm p-6">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-8 w-1/2" />
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar activePage={activePage} />
      <main className="md:pl-60 pb-20 md:pb-0">
        {children}
      </main>
      <BottomTabBar activePage={activePage} />
    </div>
  )
}
