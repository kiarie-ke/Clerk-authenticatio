# Clerk Auth App

A simple, modern authentication system built with **Next.js 15** and **Clerk**.

## Features

- **Sign In / Sign Up** — Pre-built Clerk components with custom styling
- **Social Login** — Google, GitHub, and more (configure in Clerk Dashboard)
- **Protected Routes** — Dashboard and settings require authentication
- **User Profile Management** — Built-in account settings page
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Middleware Protection** — Server-side route guards

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Clerk Authentication

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Clerk

1. Go to [clerk.com](https://clerk.com) and create an account
2. Create a new application
3. Copy your API keys from the dashboard
4. Update `.env.local` with your keys:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
clerk-auth-app/
├── app/
│   ├── (auth)/                 # Auth routes group
│   │   ├── sign-in/page.tsx    # Sign in page
│   │   ├── sign-up/page.tsx    # Sign up page
│   │   └── layout.tsx          # Auth layout (centered)
│   ├── (dashboard)/            # Protected routes group
│   │   ├── page.tsx            # Dashboard home
│   │   ├── settings/page.tsx   # Account settings
│   │   └── layout.tsx          # Dashboard layout (sidebar)
│   ├── layout.tsx              # Root layout with ClerkProvider
│   ├── page.tsx                # Landing page
│   └── globals.css             # Global styles
├── middleware.ts               # Route protection
├── .env.local                  # Environment variables
└── package.json
```

## Route Protection

The middleware (`middleware.ts`) uses a **public-by-default** approach:

| Route | Access |
|-------|--------|
| `/` | Public |
| `/sign-in` | Public |
| `/sign-up` | Public |
| `/dashboard` | Protected (requires auth) |
| `/dashboard/settings` | Protected (requires auth) |

## Customization

### Styling

Clerk components are styled via the `appearance` prop. Edit the `elements` object in:
- `app/(auth)/sign-in/page.tsx`
- `app/(auth)/sign-up/page.tsx`
- `app/(dashboard)/settings/page.tsx`

### Redirects

Change redirect URLs in `.env.local`:

```env
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Add environment variables in the Vercel dashboard under **Project Settings → Environment Variables**.

## Learn More

- [Clerk Documentation](https://clerk.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
