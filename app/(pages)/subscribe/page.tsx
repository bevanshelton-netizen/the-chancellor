'use client'

import { SectionTitle } from '@/components/sections/SectionTitle'
import { PremiumCard } from '@/components/ui/PremiumCard'
import { SUBSCRIPTION_PLANS } from '@/lib/subscription'
import { useEffect, useState } from 'react'
import { getSession } from '@/lib/auth'
import { getUserPlan } from '@/lib/subscription'
import Link from 'next/link'

// Keep paid checkout unavailable until the shared iKhokha live gate is verified.
const PAID_CHECKOUT_ENABLED = false

export default function Subscribe() {
  const [currentPlan, setCurrentPlan] = useState<string>('free')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    async function checkSubscription() {
      const session = await getSession()
      if (session?.user) {
        setIsLoggedIn(true)
        const subscription = await getUserPlan(session.user.id)
        setCurrentPlan(subscription?.tier || 'free')
      }
    }

    checkSubscription()
  }, [])

  const handleFreePlan = () => {
    if (!isLoggedIn) {
      window.location.href = '/auth/signup'
      return
    }
    setCurrentPlan('free')
  }

  return (
    <main className="bg-black min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Choose Your Plan"
          subtitle="Unlock premium access to THE CHANCELLOR™"
        />

        {isLoggedIn && (
          <div className="mb-12 p-4 bg-black border border-platinum rounded-lg text-center">
            <p className="text-platinum text-sm mb-1">Current Plan</p>
            <p className="text-gold font-serif font-bold text-2xl capitalize">{currentPlan}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {Object.values(SUBSCRIPTION_PLANS).map((plan) => (
            <div
              key={plan.id}
              className={`transform transition duration-300 ${
                currentPlan === plan.id ? 'md:scale-105' : ''
              }`}
            >
              <PremiumCard
                className={`h-full flex flex-col ${
                  currentPlan === plan.id ? 'border-platinum' : ''
                }`}
              >
                {currentPlan === plan.id && (
                  <div className="mb-4">
                    <span className="bg-gold text-black px-4 py-1 rounded-full text-sm font-semibold">
                      Current Plan
                    </span>
                  </div>
                )}

                <h3 className="text-3xl font-serif font-bold text-gold mb-2">{plan.name}</h3>
                <p className="text-platinum mb-6">Premium AI mentorship</p>

                <div className="mb-6">
                  <span className="text-5xl font-serif font-bold text-gold">{plan.price}</span>
                  <span className="text-platinum ml-2">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="text-ivory flex items-start gap-3">
                      <span className="text-gold mt-1">✓</span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {currentPlan === plan.id ? (
                  <button
                    disabled
                    className="w-full py-3 font-semibold tracking-wider uppercase rounded-lg bg-platinum text-black opacity-50 cursor-not-allowed"
                  >
                    Current Plan
                  </button>
                ) : plan.id === 'free' ? (
                  <button
                    onClick={handleFreePlan}
                    className="w-full py-3 font-semibold tracking-wider uppercase transition-all duration-300 rounded-lg border-2 border-gold text-gold hover:bg-gold hover:text-black"
                  >
                    Choose Free
                  </button>
                ) : (
                  <button
                    disabled={!PAID_CHECKOUT_ENABLED}
                    title="Paid checkout is unavailable until iKhokha activation is verified."
                    className="w-full py-3 font-semibold tracking-wider uppercase rounded-lg bg-gold text-black opacity-50 cursor-not-allowed"
                  >
                    iKhokha Checkout Opening Soon
                  </button>
                )}
              </PremiumCard>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-serif font-bold text-gold mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: 'Can I change my plan anytime?',
                a: 'You can use the Free plan now. Paid plan changes will be enabled once secure iKhokha checkout and subscription confirmation are verified.',
              },
              {
                q: 'Is there a free option?',
                a: 'Yes. Start with the Free plan. Paid Wisdom and Legacy access will be available after checkout activation.',
              },
              {
                q: 'How are payments processed?',
                a: 'The Chancellor will use iKhokha. Paid checkout is not yet enabled, and no payment should be made until the verified checkout is available here.',
              },
              {
                q: 'What payment methods will be accepted?',
                a: 'Payment methods will be displayed by iKhokha at checkout once the merchant connection is activated and tested.',
              },
              {
                q: 'Will paid access be activated automatically?',
                a: 'Paid access must only be activated after the payment provider confirms the transaction through the verified server-side callback.',
              },
              {
                q: 'Can I cancel a paid subscription?',
                a: 'Subscription cancellation and billing-period controls will be published with the paid subscription service before paid plans open.',
              },
            ].map((item, i) => (
              <PremiumCard key={i}>
                <h3 className="text-xl font-serif font-bold text-gold mb-3">{item.q}</h3>
                <p className="text-ivory leading-relaxed text-sm">{item.a}</p>
              </PremiumCard>
            ))}
          </div>
        </div>

        <div className="bg-black border border-gold rounded-lg p-12 text-center">
          <h2 className="text-4xl font-serif font-bold text-gold mb-4">
            Ready to Transform Your Life?
          </h2>
          <p className="text-ivory text-lg mb-8 max-w-2xl mx-auto">
            Join a community walking in wisdom, building with purpose, and creating lasting legacies.
          </p>
          {!isLoggedIn ? (
            <Link href="/auth/signup" className="btn-premium">
              Create Your Account
            </Link>
          ) : currentPlan === 'free' ? (
            <p className="text-platinum" role="status">
              Paid upgrades will open when iKhokha checkout is activated and verified.
            </p>
          ) : (
            <Link href="/dashboard" className="btn-premium">
              Go to Dashboard
            </Link>
          )}
        </div>
      </div>
    </main>
  )
}
