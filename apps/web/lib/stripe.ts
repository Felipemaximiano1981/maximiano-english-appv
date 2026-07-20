import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2023-10-16',
})

export const PLAN_PRICES: Record<'PREMIUM' | 'PRO', string> = {
  PREMIUM: process.env.STRIPE_PRICE_PREMIUM || '',
  PRO: process.env.STRIPE_PRICE_PRO || '',
}
