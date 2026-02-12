
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { supabase } from './lib/supabase';
import { UserProfile, AuthView } from './types';
import SignIn from './components/Auth/SignIn';
import SignUp from './components/Auth/SignUp';
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';
import Dashboard from './components/Dashboard';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Initial session fetch
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching profile:', error);
    } else {
      setProfile(data as UserProfile);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50">
        {session && <Navigation profile={profile} />}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route 
              path="/" 
              element={session ? <Navigate to="/dashboard" /> : <SignIn />} 
            />
            <Route 
              path="/signup" 
              element={session ? <Navigate to="/dashboard" /> : <SignUp />} 
            />
            <Route 
              path="/forgot-password" 
              element={<ForgotPassword />} 
            />
            <Route 
              path="/reset-password" 
              element={<ResetPassword />} 
            />
            <Route 
              path="/dashboard" 
              element={session ? <Dashboard profile={profile} session={session} /> : <Navigate to="/" />} 
            />
          </Routes>
        </main>
        
        {/* Footer info for setup */}
        {!session && (
          <div className="fixed bottom-4 right-4 max-w-xs bg-white p-4 rounded-lg shadow-lg border border-slate-200 text-xs">
            <h4 className="font-bold text-slate-800 mb-1">Setup Instructions</h4>
            <p className="text-slate-600">
              Check <b>README.md</b> to configure your Supabase environment and database tables.
            </p>
          </div>
        )}
      </div>
    </HashRouter>
  );
};

export default App;
