import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Calendar, Building2, Phone, MapPin, Edit2, Camera, Save } from 'lucide-react';
import clsx from 'clsx';

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: 'Murali',
    lastName: 'Admin',
    email: 'murali@example.com',
    role: 'ADMIN',
    phone: '+91 98765 43210',
    company: 'CRM System',
    location: 'India',
    joinedDate: '2024-01-15',
    bio: 'System administrator and business operations lead.',
  });

  const [editForm, setEditForm] = useState({ ...profile });

  useEffect(() => {
    // Try to load user data from localStorage
    const storedUser = localStorage.getItem('crm_user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        console.log('👤 Loaded user profile from storage:', userData);
        setProfile((prev) => ({
          ...prev,
          firstName: userData.firstName || prev.firstName,
          lastName: userData.lastName || prev.lastName,
          email: userData.email || prev.email,
          role: userData.role?.name || userData.role || prev.role,
        }));
      } catch (err) {
        console.warn('⚠️ Could not parse stored user data');
      }
    }
  }, []);

  const handleSave = () => {
    console.log('💾 Saving profile:', editForm);
    setProfile(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({ ...profile });
    setIsEditing(false);
  };

  const infoFields = [
    { label: 'Email', value: profile.email, icon: Mail },
    { label: 'Role', value: profile.role, icon: Shield },
    { label: 'Phone', value: profile.phone, icon: Phone },
    { label: 'Company', value: profile.company, icon: Building2 },
    { label: 'Location', value: profile.location, icon: MapPin },
    { label: 'Member Since', value: new Date(profile.joinedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }), icon: Calendar },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white flex items-center gap-3">
          <User className="w-8 h-8 text-primary-600" />
          Profile
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 mt-1">
          Manage your personal information and account details
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft overflow-hidden border border-neutral-200 dark:border-neutral-700">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-primary-600 to-secondary-600 relative">
          <div className="absolute inset-0 opacity-10">
            <div
              className="w-full h-full"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
          </div>
        </div>

        {/* Avatar & Name */}
        <div className="px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg border-4 border-white dark:border-neutral-800">
                {profile.firstName[0]}{profile.lastName[0]}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center shadow-md hover:bg-primary-500 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                {profile.firstName} {profile.lastName}
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400">{profile.bio}</p>
            </div>
            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              id="edit-profile-btn"
              className={clsx(
                'flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300',
                isEditing
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/25'
                  : 'bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-500/25'
              )}
            >
              {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isEditing ? (
          <>
            {[
              { label: 'First Name', key: 'firstName', icon: User },
              { label: 'Last Name', key: 'lastName', icon: User },
              { label: 'Email', key: 'email', icon: Mail },
              { label: 'Phone', key: 'phone', icon: Phone },
              { label: 'Company', key: 'company', icon: Building2 },
              { label: 'Location', key: 'location', icon: MapPin },
            ].map((field) => (
              <div
                key={field.key}
                className="bg-white dark:bg-neutral-800 rounded-xl p-5 border border-neutral-200 dark:border-neutral-700"
              >
                <label className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 mb-2 flex items-center gap-2">
                  <field.icon className="w-4 h-4" />
                  {field.label}
                </label>
                <input
                  type={field.key === 'email' ? 'email' : 'text'}
                  value={editForm[field.key]}
                  onChange={(e) => setEditForm({ ...editForm, [field.key]: e.target.value })}
                  className="w-full mt-2 px-4 py-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            ))}
            <div className="md:col-span-2 flex gap-3 justify-end">
              <button
                onClick={handleCancel}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          infoFields.map((field) => (
            <div
              key={field.label}
              className="bg-white dark:bg-neutral-800 rounded-xl p-5 border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 transition-colors">
                  <field.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                    {field.label}
                  </p>
                  <p className="text-base font-semibold text-neutral-900 dark:text-white mt-0.5">
                    {field.value}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}

export default Profile;
