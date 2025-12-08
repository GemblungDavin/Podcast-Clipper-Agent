import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
  typescript: true,
});

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 29,
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
    features: [
      '30 clips per month',
      'Up to 1 hour videos',
      '3 social platforms',
      'Basic caption styles',
      'Email support',
    ],
    clipsPerMonth: 30,
    maxDuration: 3600,
    socialPlatforms: 3,
  },
  pro: {
    name: 'Pro',
    price: 49,
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    features: [
      'Unlimited clips',
      'Up to 2 hour videos',
      'All social platforms',
      'Advanced caption styles',
      'Priority processing',
      'Priority support',
      'Custom branding',
    ],
    clipsPerMonth: -1,
    maxDuration: 7200,
    socialPlatforms: -1,
  },
} as const;

export type PlanId = keyof typeof PLANS;
