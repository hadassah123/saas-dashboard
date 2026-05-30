'use client';

import NotificationPanel from './NotificationPanel';
import { useAuthStore } from '@/context/authStore';

export default function Header() {
  const { user } = useAuthStore();

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-20">
      <div className="flex items-center justify-between p-4 md:p-6 md:ml-64">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <NotificationPanel />
      </div>
    </header>
  );
}
