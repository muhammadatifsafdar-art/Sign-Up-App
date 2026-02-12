
import React from 'react';
import { supabase } from '../lib/supabase';
import { UserProfile } from '../types';
import { LogOut, ShieldCheck, User, Menu } from 'lucide-react';

interface NavigationProps {
  profile: UserProfile | null;
}

const Navigation: React.FC<NavigationProps> = ({ profile }) => {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-8 w-8 text-indigo-600" />
            <span className="text-xl font-bold text-slate-900 hidden sm:block">SecureRBAC Hub</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center px-3 py-1 bg-slate-100 rounded-full">
              <span className={`w-2 h-2 rounded-full mr-2 ${
                profile?.role === 'admin' ? 'bg-red-500' : 
                profile?.role === 'editor' ? 'bg-amber-500' : 'bg-green-500'
              }`}></span>
              <span className="text-sm font-medium text-slate-700 capitalize">
                {profile?.role || 'Guest'}
              </span>
            </div>

            <div className="relative group">
              <button className="p-1 rounded-full text-slate-500 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <User className="h-6 w-6" />
              </button>
            </div>

            <button
              onClick={handleSignOut}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
