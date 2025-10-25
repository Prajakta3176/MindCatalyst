import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';
import AdminDashboard from './RoleBasedDashboards/AdminDashboard';
import FacultyDashboard from './RoleBasedDashboards/FacultyDashboard';
import StudentDashboard from './RoleBasedDashboards/StudentDashboard';


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON
);

const Dashboard = () => {
  const { role } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        console.log('Dashboard: Getting user for role:', role);
        const { data: { user }, error } = await supabase.auth.getUser();
        
        console.log('Dashboard: User data:', user);
        console.log('Dashboard: Auth error:', error);
        
        if (error || !user) {
          console.log('Dashboard: No user found, redirecting to auth');
          navigate(`/auth/${role}`);
          return;
        }

        // Get user profile with role
        console.log('Dashboard: Fetching profile for user:', user.id);
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        console.log('Dashboard: Profile data:', profile);
        console.log('Dashboard: Profile error:', profileError);

        if (profileError || !profile) {
          console.log('Dashboard: No profile found, redirecting to auth');
          navigate(`/auth/${role}`);
          return;
        }

        // Verify user role matches the route
        console.log('Dashboard: Profile role:', profile.role, 'Expected role:', role);
        if (profile.role !== role) {
          console.log('Dashboard: Role mismatch, redirecting to correct dashboard');
          navigate(`/${profile.role}/dashboard`);
          return;
        }

        console.log('Dashboard: Setting user data');
        setUser({
          ...user,
          ...profile
        });
      } catch (error) {
        console.error('Dashboard: Error getting user:', error);
        navigate(`/auth/${role}`);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [role, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Render appropriate dashboard based on role
  switch (role) {
    case 'admin':
      return <AdminDashboard user={user} />;
    case 'faculty':
      return <FacultyDashboard user={user} />;
    case 'student':
      return <StudentDashboard user={user} />;
    default:
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Invalid Role</h1>
            <p className="mt-2 text-gray-600">Please select a valid role to continue.</p>
            <button
              onClick={() => navigate('/auth')}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Go Back
            </button>
          </div>
        </div>
      );
  }
};

export default Dashboard;