'use client';

import { useState } from 'react';
import { useAuthStore } from '@/context/authStore';
import { Card } from '@/components/Cards';
import { User, Mail, Calendar, UserCheck } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, you would save to the backend here
  };

  return (
    <div className="p-6 md:p-12 space-y-12 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info Card */}
        <Card className="lg:col-span-1">
          <div className="text-center py-4">
            <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto flex items-center justify-center mb-6">
              <User size={56} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">
              {user?.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-3 text-lg">
              {user?.email}
            </p>
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <UserCheck size={16} />
              <span className="capitalize font-medium">{user?.role}</span>
            </div>
          </div>
        </Card>

        {/* Profile Details */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Profile Information
          </h3>

          <div className="space-y-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-900 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-900 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Member Since
              </label>
              <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700">
                <Calendar size={20} className="text-gray-400" />
                <span className="text-gray-900 dark:text-white">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : 'N/A'}
                </span>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
                >
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={handleSave}
                    className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg font-medium transition"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Account Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        <Card>
          <div className="text-center py-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">
              Account Status
            </p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              Active
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center py-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">
              Sessions
            </p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              2
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center py-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">
              Last Login
            </p>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              Today
            </p>
          </div>
        </Card>
      </div>

      {/* Security Settings */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
          Security Settings
        </h3>
        <div className="space-y-6">
          <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                Password
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Last changed 60 days ago
              </p>
            </div>
            <button className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium transition">
              Change
            </button>
          </div>
          <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                Two-Factor Authentication
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Currently disabled
              </p>
            </div>
            <button className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium transition">
              Enable
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
