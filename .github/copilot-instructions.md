# SaaS Dashboard Project Instructions

This is a comprehensive SaaS dashboard built with Next.js, TypeScript, Tailwind CSS, and Recharts.

## Features
- Login/Signup authentication with Zustand state management
- Dashboard with analytics overview and interactive charts
- User profile management
- Analytics charts with Recharts (Line, Bar, Pie)
- Dark mode toggle with persistent storage
- Notifications panel with real-time updates
- Settings page with preferences and security options
- Responsive design for all devices

## Tech Stack
- **Framework:** Next.js 16+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Charts:** Recharts 2.10+
- **Icons:** Lucide React
- **State Management:** Zustand
- **Build Tool:** Next.js built-in

## Project Structure
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (redirects to login/dashboard)
│   ├── login/ (login page)
│   ├── signup/ (signup page)
│   └── dashboard/ (protected routes)
│       ├── layout.tsx (auth layout)
│       ├── page.tsx (main dashboard)
│       ├── profile/ (user profile)
│       └── settings/ (settings page)
├── components/ (UI components)
├── context/ (Zustand stores)
├── types/ (TypeScript types)
└── app/globals.css
```

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm/yarn/pnpm

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000 in your browser.

### Build for Production
```bash
npm run build
npm run start
```

## Demo Credentials
- Email: demo@example.com
- Password: password

## Key Components

### Authentication (Zustand Store)
- `useAuthStore()` - Login, signup, logout, user state

### Theme Management (Zustand Store)
- `useThemeStore()` - Toggle dark mode with localStorage persistence

### Notifications (Zustand Store)
- `useNotificationStore()` - Manage notifications

### Protected Routes
- Dashboard routes require authentication
- Redirect to login if not authenticated

## Customization

### Add New Pages
1. Create folder in `src/app/dashboard/`
2. Add `page.tsx`
3. Inherits layout with auth & sidebar

### Modify Charts
- Edit `src/components/Charts.tsx`
- Change data in page components

### Styling
- Tailwind CSS in `tailwind.config.ts`
- Global styles in `src/app/globals.css`
- Dark mode classes: `dark:` prefix

## File Structure Completed
- [x] Authentication pages (login/signup)
- [x] Protected dashboard layout
- [x] Dashboard with analytics
- [x] User profile page
- [x] Settings page
- [x] Notification system
- [x] Dark mode implementation
- [x] Zustand stores (auth, theme, notifications)
- [x] Recharts integration
- [x] Responsive design
- [x] TypeScript configuration
- [x] Tailwind CSS setup

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables
No environment variables required for local development.

## Deployment
The project is ready to deploy on:
- Vercel (recommended)
- Netlify
- Any Node.js hosting

## Additional Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [Zustand](https://github.com/pmndrs/zustand)
- [Lucide Icons](https://lucide.dev)

