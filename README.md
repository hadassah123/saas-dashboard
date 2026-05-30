# SaaS Dashboard

A comprehensive, full-featured SaaS dashboard built with Next.js, TypeScript, Tailwind CSS, and Recharts.

## Features

- 🔐 **Authentication**: Login and signup pages with form validation
- 📊 **Dashboard**: Real-time analytics with interactive charts
- 👤 **User Profile**: View and edit user information
- ⚙️ **Settings**: Comprehensive settings page for preferences and security
- 🔔 **Notifications**: Real-time notification panel with categorization
- 🌙 **Dark Mode**: Seamless dark/light mode toggle with persistent storage
- 📈 **Analytics Charts**: Interactive line, bar, and pie charts using Recharts
- 📱 **Responsive Design**: Fully responsive for mobile, tablet, and desktop
- 🎨 **Modern UI**: Clean and professional design with Tailwind CSS

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org) 16+ with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Charts**: [Recharts](https://recharts.org)
- **Icons**: [Lucide React](https://lucide.dev)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page (redirects to login/dashboard)
│   ├── login/
│   │   └── page.tsx         # Login page
│   ├── signup/
│   │   └── page.tsx         # Signup page
│   └── dashboard/
│       ├── layout.tsx       # Dashboard layout (auth protected)
│       ├── page.tsx         # Main dashboard with analytics
│       ├── profile/
│       │   └── page.tsx     # User profile page
│       └── settings/
│           └── page.tsx     # Settings page
├── components/
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── Header.tsx           # Dashboard header
│   ├── ThemeToggle.tsx      # Dark mode toggle
│   ├── NotificationPanel.tsx # Notification dropdown
│   ├── Cards.tsx            # Card components
│   ├── Charts.tsx           # Chart components
│   └── index.ts             # Component exports
├── context/
│   ├── authStore.ts         # Auth state management (Zustand)
│   ├── themeStore.ts        # Theme state management
│   └── notificationStore.ts # Notification state management
├── types/
│   └── index.ts             # TypeScript type definitions
└── app/
    └── globals.css          # Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository and navigate to the project directory
2. Install dependencies:

```bash
npm install
```

### Running Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Demo Credentials

- **Email**: demo@example.com
- **Password**: password

## Usage

### Login/Signup
- Navigate to `/login` for the login page
- Use demo credentials or create a new account on `/signup`
- After authentication, you'll be redirected to the dashboard

### Dashboard
The main dashboard displays:
- Key metrics (Total Revenue, Total Users, Conversion Rate, Monthly Growth)
- Revenue and user trends (Line chart)
- Conversions and revenue comparison (Bar chart)
- Data distribution (Pie chart)
- Recent activity feed

### User Profile
View and edit your profile information:
- Full name and email
- Account status and last login
- Security settings (password, 2FA)

### Settings
Customize your dashboard experience:
- Dark mode toggle
- Notification preferences
- Privacy settings
- Sound effects control
- Auto backup options
- Storage management

### Notifications
Access real-time notifications:
- View notification history
- Mark notifications as read
- Remove individual notifications
- Clear all notifications

## Dark Mode

Dark mode is fully integrated with:
- Class-based dark mode toggle
- Persistent storage using localStorage
- Smooth transitions between themes
- All components styled for dark mode

Toggle dark mode using the theme button in the sidebar.

## Build for Production

```bash
npm run build
npm run start
```

## Key Features Implementation

### Authentication (Zustand Store)
The auth system uses Zustand for state management:
```typescript
import { useAuthStore } from '@/context/authStore';

const { user, login, logout, isAuthenticated } = useAuthStore();
```

### Theme Management
Toggle between light and dark modes:
```typescript
import { useThemeStore } from '@/context/themeStore';

const { isDarkMode, toggleDarkMode } = useThemeStore();
```

### Notifications
Manage notifications in real-time:
```typescript
import { useNotificationStore } from '@/context/notificationStore';

const { notifications, addNotification, markAsRead } = useNotificationStore();
```

### Protected Routes
Dashboard routes are protected by the auth layout:
```typescript
// src/app/dashboard/layout.tsx
// Checks isAuthenticated and redirects to login if needed
```

## Customization

### Adding New Pages
1. Create a new folder in `src/app/dashboard/`
2. Add `page.tsx` file
3. Use the dashboard layout for consistency

### Modifying Charts
Chart components are in `src/components/Charts.tsx`. Modify data or styling as needed.

### Styling
All components use Tailwind CSS. Customize by:
- Modifying `tailwind.config.ts`
- Updating `src/app/globals.css`
- Using Tailwind classes in components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Server-side rendering with Next.js
- Image optimization
- Code splitting with dynamic imports
- Efficient state management with Zustand
- Responsive design for optimal mobile performance

## Troubleshooting

### Dark mode not working
- Clear browser cache and localStorage
- Ensure `html.dark` class is applied to the root element

### Charts not rendering
- Check that Recharts is properly installed
- Verify data format matches expected structure

### Login redirect issues
- Clear session/cookies
- Check authentication context initialization

## Future Enhancements

- [ ] Backend API integration
- [ ] Database integration
- [ ] Real user authentication
- [ ] Advanced analytics
- [ ] Export functionality
- [ ] Multi-language support
- [ ] Unit tests
- [ ] E2E tests

## License

MIT

## Support

For issues or questions, please refer to the official documentation:
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Recharts Docs](https://recharts.org/en-US)
- [Zustand Docs](https://github.com/pmndrs/zustand)

