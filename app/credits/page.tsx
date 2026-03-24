"use client"

import { useAuth } from '@/lib/auth-context'
import { AppLayout } from '@/components/sellr/app-layout'
import { CreditsRing } from '@/components/sellr/credits-ring'
import { CREDIT_PACKS, type Transaction } from '@/lib/types'
import { cn } from '@/lib/utils'

// Mock transactions for demo
const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_1',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24),
    description: 'AI conversation - Offer ideas',
    credits: 1,
    type: 'used'
  },
  {
    id: 'tx_2',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    description: 'AI conversation - Sales copy',
    credits: 1,
    type: 'used'
  },
  {
    id: 'tx_3',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
    description: 'Welcome bonus',
    credits: 20,
    type: 'added'
  }
]

export default function CreditsPage() {
  const { user } = useAuth()
  
  const transactions = MOCK_TRANSACTIONS

  return (
    <AppLayout activePage="credits">
      <div className="p-6 md:p-8 max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">
          Your Credits
        </h1>

        {/* Credit Balance Display */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <CreditsRing 
              current={user?.credits ?? 0} 
              max={user?.plan === 'unlimited' ? 999 : 100}
              size="lg"
            />
            <div className="text-center md:text-left">
              <p className="text-lg text-muted-foreground mb-1">
                Credits Remaining
              </p>
              <p className="text-4xl font-bold text-foreground">
                {user?.plan === 'unlimited' ? 'Unlimited' : user?.credits ?? 0}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {user?.totalMessagesUsed ?? 0} messages sent this month
              </p>
            </div>
          </div>
        </div>

        {/* Credit Packs */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Get More Credits
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {CREDIT_PACKS.map((pack) => (
              <div
                key={pack.id}
                className={cn(
                  "relative bg-card border rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1",
                  pack.popular ? "border-primary shadow-md" : "border-border"
                )}
              >
                {pack.popular && (
                  <div className="absolute -top-3 right-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {pack.name}
                </h3>
                
                <div className="mb-4">
                  <span className="text-3xl font-bold text-foreground">
                    {pack.credits === 'unlimited' ? '∞' : pack.credits}
                  </span>
                  <span className="text-muted-foreground ml-2">credits</span>
                </div>
                
                <p className="text-2xl font-semibold text-primary mb-4">
                  {pack.price}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {pack.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckIcon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a
                  href={pack.whopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "block w-full py-3 px-4 rounded-full text-center font-medium transition-colors",
                    pack.popular
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  )}
                >
                  Get {pack.name} on Whop
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Transaction History */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Transaction History
          </h2>
          
          {transactions.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <HistoryIcon className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                No transactions yet
              </p>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">
                        Date
                      </th>
                      <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">
                        Description
                      </th>
                      <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground">
                        Credits
                      </th>
                      <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground">
                        Type
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, i) => (
                      <tr 
                        key={tx.id} 
                        className={cn(
                          "border-b border-border last:border-0",
                          i % 2 === 1 && "bg-muted/30"
                        )}
                      >
                        <td className="py-4 px-6 text-sm text-foreground">
                          {new Date(tx.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </td>
                        <td className="py-4 px-6 text-sm text-foreground">
                          {tx.description}
                        </td>
                        <td className={cn(
                          "py-4 px-6 text-sm text-right font-medium",
                          tx.type === 'added' ? "text-green-600" : "text-foreground"
                        )}>
                          {tx.type === 'added' ? '+' : '-'}{tx.credits}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <span className={cn(
                            "inline-flex px-2 py-1 text-xs font-medium rounded-full",
                            tx.type === 'added' 
                              ? "bg-green-100 text-green-700" 
                              : "bg-muted text-muted-foreground"
                          )}>
                            {tx.type === 'added' ? 'Added' : 'Used'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function HistoryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  )
}
