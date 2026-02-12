
import React from 'react';
import { UserProfile } from '../types';
import { Shield, FileText, Settings, Users, Activity, ExternalLink } from 'lucide-react';

interface DashboardProps {
  profile: UserProfile | null;
  session: any;
}

const Dashboard: React.FC<DashboardProps> = ({ profile, session }) => {
  const role = profile?.role || 'user';

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Hello, {profile?.full_name || 'Guest'}</h1>
            <p className="text-slate-500 mt-1">
              You are signed in as <span className="font-semibold text-slate-700">{session.user.email}</span>
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider ${
              role === 'admin' ? 'bg-red-100 text-red-700 border border-red-200' :
              role === 'editor' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
              'bg-green-100 text-green-700 border border-green-200'
            }`}>
              {role} Workspace
            </span>
          </div>
        </div>
      </div>

      {/* Grid for Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Statistics Widget - All Roles */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">Your Activity</h3>
            <Activity className="text-indigo-600 h-5 w-5" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Logins this week</span>
              <span className="font-bold">12</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Data usage</span>
              <span className="font-bold">2.4 GB</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full w-[65%]"></div>
            </div>
          </div>
        </div>

        {/* Action Widgets based on Roles */}
        {(role === 'editor' || role === 'admin') && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">Content Management</h3>
              <FileText className="text-indigo-600 h-5 w-5" />
            </div>
            <p className="text-sm text-slate-500 mb-4">Manage pages, blog posts, and media assets in the workspace.</p>
            <button className="w-full py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold hover:bg-indigo-100 transition-colors flex items-center justify-center">
              Go to CMS <ExternalLink className="ml-2 h-4 w-4" />
            </button>
          </div>
        )}

        {role === 'admin' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">System Settings</h3>
              <Settings className="text-indigo-600 h-5 w-5" />
            </div>
            <p className="text-sm text-slate-500 mb-4">Global configuration, API keys, and security audits.</p>
            <button className="w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors">
              Admin Control Panel
            </button>
          </div>
        )}

        {role === 'admin' && (
          <div className="bg-indigo-600 p-6 rounded-2xl shadow-lg text-white md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">User Management</h3>
              <Users className="text-indigo-200 h-6 w-6" />
            </div>
            <p className="text-indigo-100 text-sm mb-6">Review, approve, and assign roles to new team members.</p>
            <div className="flex -space-x-2 overflow-hidden mb-6">
              {[1, 2, 3, 4].map(i => (
                <img key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-indigo-600" src={`https://picsum.photos/32/32?random=${i}`} alt="user" />
              ))}
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold ring-2 ring-indigo-600">
                +12
              </div>
            </div>
            <button className="w-full py-2 bg-white text-indigo-600 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors">
              Manage 48 Users
            </button>
          </div>
        )}

        {role === 'user' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Getting Started</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <span className="font-bold block mb-1">Documentation</span>
                <span className="text-slate-500">Read our comprehensive guide to get started.</span>
              </div>
              <div className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <span className="font-bold block mb-1">Support</span>
                <span className="text-slate-500">Need help? Open a ticket with our support team.</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Role Comparison/Info Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center">
          <Shield className="h-5 w-5 text-indigo-600 mr-2" />
          <h2 className="text-lg font-bold text-slate-800">RBAC Permissions Overview</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold">
              <tr>
                <th className="px-6 py-3">Feature</th>
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Editor</th>
                <th className="px-6 py-3">Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="px-6 py-4 font-medium">View Dashboard</td>
                <td className="px-6 py-4">✅</td>
                <td className="px-6 py-4">✅</td>
                <td className="px-6 py-4">✅</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium">Edit Content</td>
                <td className="px-6 py-4">❌</td>
                <td className="px-6 py-4">✅</td>
                <td className="px-6 py-4">✅</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium">Delete Assets</td>
                <td className="px-6 py-4">❌</td>
                <td className="px-6 py-4">❌</td>
                <td className="px-6 py-4">✅</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium">Manage Users</td>
                <td className="px-6 py-4">❌</td>
                <td className="px-6 py-4">❌</td>
                <td className="px-6 py-4">✅</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
