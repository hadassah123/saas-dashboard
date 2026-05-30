'use client';

import { useState } from 'react';
import { Card } from '@/components/Cards';
import ThemeToggle from '@/components/ThemeToggle';
import { Bell, Lock, Eye, Volume2, Database } from 'lucide-react';

interface Setting {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([
    {
      id: 'notifications',
      title: 'Notifications',
      description: 'Enable email and push notifications',
      icon: <Bell size={24} />,
      enabled: true,
    },
    {
      id: 'privacy',
      title: 'Privacy Mode',
      description: 'Hide sensitive data by default',
      icon: <Eye size={24} />,
      enabled: false,
    },
    {
      id: 'sounds',
      title: 'Sound Effects',
      description: 'Play sounds for notifications',
      icon: <Volume2 size={24} />,
      enabled: true,
    },
    {
      id: 'backup',
      title: 'Auto Backup',
      description: 'Automatically backup your data',
      icon: <Database size={24} />,
      enabled: true,
    },
  ]);

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
      )
    );
  };

  return (
    <div className="p-6 md:p-12 space-y-10 max-w-4xl">
      {/* General Settings */}
      <Card>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 pb-6 border-b border-gray-200 dark:border-gray-700">
          Settings
        </h2>

        {/* Theme Setting */}
        <div className="space-y-8">
          <div className="flex justify-between items-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="space-y-2">
              <p className="font-semibold text-lg text-gray-900 dark:text-white">
                Dark Mode
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Toggle between light and dark themes
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>\n      </Card>\n\n      {/* Preferences */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
          Preferences
        </h3>

        <div className="space-y-5">
          {settings.map((setting) => (
            <div
              key={setting.id}
              className="flex justify-between items-center p-5 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-5">
                <div className="text-blue-600 dark:text-blue-400">
                  {setting.icon}
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {setting.title}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {setting.description}
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={setting.enabled}
                  onChange={() => toggleSetting(setting.id)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
          ))}
        </div>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
          Privacy & Security
        </h3>

        <div className="space-y-5">
          <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Lock size={20} className="text-blue-600" />
                <p className="font-semibold text-gray-900 dark:text-white">
                  Session Timeout
                </p>
              </div>
              <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium">
                <option>15 minutes</option>
                <option>30 minutes</option>
                <option>1 hour</option>
                <option>Never</option>
              </select>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Automatically log out after inactivity
            </p>
          </div>

          <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-gray-900 dark:text-white">
                Active Sessions
              </p>
              <button className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-semibold hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition">
                View All
              </button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Currently logged in on 2 devices
            </p>
          </div>
        </div>
      </Card>

      {/* Data & Storage */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
          Data & Storage
        </h3>

        <div className="space-y-6">
          <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-gray-900 dark:text-white">
                Storage Used
              </p>
              <p className="text-gray-600 dark:text-gray-400 font-medium">4.2 GB / 10 GB</p>
            </div>
            <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{ width: '42%' }}
              ></div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition">
              Export Data
            </button>
            <button className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl font-semibold transition">
              Upgrade Storage
            </button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200 dark:border-red-900">
        <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-8 pb-6 border-b border-red-200 dark:border-red-900">
          Danger Zone
        </h3>

        <div className="space-y-4">
          <button className="w-full px-6 py-3 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-semibold transition">
            Clear Cache
          </button>
          <button className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition">
            Delete Account
          </button>
        </div>
      </Card>
    </div>
  );
}
