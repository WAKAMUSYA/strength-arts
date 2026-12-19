'use server'

import { createClient } from '@/utils/supabase/server'
import Stripe from 'stripe'
import { redirect } from 'next/navigation'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export async function createPortalSession() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: subData } = await supabase
    .from('sa_subscriptions')
    .select('stripe_customer_id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!subData?.stripe_customer_id) {
    // They are PRO manually via database, not via Stripe
    throw new Error('No Stripe subscription found for this account.')
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '')
  const session = await stripe.billingPortal.sessions.create({
    customer: subData.stripe_customer_id,
    return_url: `${siteUrl}/dashboard`,
  })

  if (session.url) {
    redirect(session.url)
  }
}
