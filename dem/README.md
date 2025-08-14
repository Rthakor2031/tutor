# Tutor DEM - Patient Management System

A Next.js application for managing patients, reminders, and follow-ups, built with Supabase for authentication and data storage.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Features

- User authentication with Supabase Auth
- Patient management (add, edit, delete)
- Reminder system for follow-ups
- Protected routes for authenticated users
- Responsive UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project set up

### Environment Setup

Create a `.env.local` file in the root directory with the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

Replace the placeholder values with your actual Supabase project credentials.

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Project Structure

- `/src/app` - Next.js App Router pages and layouts
- `/src/components` - Reusable React components
- `/src/contexts` - React context providers (Auth)
- `/src/hooks` - Custom React hooks for data fetching
- `/src/lib` - Utility functions and configuration

## Authentication

The application uses Supabase Authentication with the following features:

- Email/password login
- Social login (Google, GitHub)
- Protected routes for authenticated users
- Session management

## Testing the Connection

To test your Supabase connection and authentication setup, visit the `/test-connection` route after starting the application.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
