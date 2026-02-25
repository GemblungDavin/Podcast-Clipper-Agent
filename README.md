# ClipCast MVP

Turn podcasts into viral clips with AI. ClipCast automatically detects engaging moments and creates stunning vertical clips for TikTok, YouTube Shorts, and Instagram Reels.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/clipcast-mvp&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,STRIPE_SECRET_KEY,STRIPE_WEBHOOK_SECRET,OPENAI_API_KEY,RESEND_API_KEY)

## Features

- **YouTube & File Upload** - Paste a YouTube link or upload MP3/MP4/M4A files up to 2 hours
- **AI Moment Detection** - Automatically finds 8-12 viral moments using loudness, sentiment, and keyword analysis
- **Animated Captions** - Large, eye-catching captions with auto emoji insertion
- **Brand Customization** - Choose your brand color for clips
- **One-Click Publishing** - Post to TikTok, YouTube Shorts, Instagram Reels, and X
- **Real-time Progress** - Watch processing with live logs
- **Referral System** - Earn 7 days free for each referral

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth (Email + GitHub OAuth)
- **Storage**: Supabase Storage
- **Payments**: Stripe Checkout
- **Email**: Resend
- **Video Rendering**: Remotion
- **Deployment**: Vercel

## Design System (Premium VC-Backed Startup Style)

The project features a premium, modern design aesthetic:

- **Typography**:
  - **Headings**: Bebas Neue (Uppercased, tight tracking)
  - **Body**: Poppins (Clean, modern sans-serif)
  - **Technical**: Fira Code (Monospace for data/logs)
  - **UI**: Instrument Sans (High legibility for interfaces)

- **Colors**:
  - **Primary**: Electric Blue (`hsl(223, 100%, 50%)`)
  - **Secondary**: Coral Orange (`hsl(10, 100%, 64%)`)
  - **Background**: Deep Navy/Black (`hsl(222, 47%, 4%)`)

- **Effects**:
  - Glassmorphism (Backdrop blur, translucent borders)
  - Mesh Gradients
  - 3D Transforms & Perspective
  - Smooth "Spring" Animations

## Getting Started

## Quick Start (Jalankan Langsung di Laptop)

Untuk setup paling cepat di laptop lokal (manual test UI pribadi):

```bash
npm install
npm run setup:local
npm run dev
```

Buka `http://localhost:3000`.

> Secara default, setup ini **tidak mewajibkan Supabase/Stripe/Resend**.
> Kamu tetap bisa tes landing page dan UI umum. Integrasi backend bisa diaktifkan belakangan.

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Stripe account
- OpenAI API key
- Resend account

### 1. Clone and Install

```bash
git clone https://github.com/yourusername/clipcast-mvp.git
cd clipcast-mvp
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from `supabase/schema.sql`
3. Enable GitHub OAuth in Authentication > Providers
4. Copy your project URL and anon key

### 3. Set Up Stripe

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Create two subscription products:
   - **Starter** ($29/month)
   - **Pro** ($49/month)
3. Copy the price IDs for each product
4. Set up a webhook endpoint pointing to `/api/stripe/webhook`
5. Add these events to the webhook:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`

### 4. Set Up OpenAI

1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. Ensure you have access to the Whisper API

### 5. Set Up Resend

1. Create account at [resend.com](https://resend.com)
2. Add and verify your domain
3. Get your API key

### 6. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Untuk tes manual di laptop, cukup `NEXT_PUBLIC_APP_URL`.
Variabel lain bersifat opsional dan hanya dibutuhkan saat fitur terkait ingin diaktifkan.

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Wajib? | Kegunaan |
|----------|--------|----------|
| `NEXT_PUBLIC_APP_URL` | Ya | URL aplikasi lokal/production |
| `NEXT_PUBLIC_SUPABASE_URL` | Opsional | Auth + data dashboard via Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Opsional | Client key untuk Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Opsional | Server action/API yang butuh akses elevated Supabase |
| `STRIPE_SECRET_KEY` | Opsional | Membuat checkout dan proses billing |
| `STRIPE_WEBHOOK_SECRET` | Opsional | Verifikasi webhook Stripe |
| `STRIPE_STARTER_PRICE_ID` | Opsional | Price ID paket Starter |
| `STRIPE_PRO_PRICE_ID` | Opsional | Price ID paket Pro |
| `OPENAI_API_KEY` | Opsional | Proses AI (Whisper/transcription) |
| `RESEND_API_KEY` | Opsional | Kirim email otomatis |

## Social Platform Setup (Optional)

### TikTok
1. Apply for TikTok for Developers
2. Create an app with Video Upload permission
3. Add OAuth callback URL

### YouTube
1. Enable YouTube Data API v3 in Google Cloud Console
2. Create OAuth 2.0 credentials
3. Add authorized redirect URIs

### Instagram
1. Create a Meta Developer account
2. Set up Instagram Graph API
3. Add your Business account

### X (Twitter)
1. Apply for Twitter Developer access
2. Create a project with OAuth 2.0
3. Add callback URLs

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Import project to Vercel
3. Add all environment variables
4. Deploy

### Post-Deployment

1. Update `NEXT_PUBLIC_APP_URL` to your production URL
2. Update Stripe webhook URL
3. Update OAuth callback URLs
4. Verify Resend domain

## Project Structure

```
clipcast-mvp/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Auth pages (login, signup)
│   │   ├── (dashboard)/       # Dashboard pages
│   │   ├── api/               # API routes
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   ├── landing/           # Landing page components
│   │   ├── dashboard/         # Dashboard components
│   │   └── providers/         # Context providers
│   ├── lib/                   # Utilities and configurations
│   ├── remotion/              # Remotion video compositions
│   └── types/                 # TypeScript types
├── supabase/
│   └── schema.sql             # Database schema
└── public/                    # Static assets
```

## License

MIT License - feel free to use this for your own projects!

## Support

For support, email support@clipcast.app or open an issue on GitHub.
