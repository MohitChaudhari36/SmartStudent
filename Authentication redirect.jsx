import { useEffect } from 'react';
import useUser from "@/utils/useUser";
import { GraduationCap } from 'lucide-react';

function MainComponent() {
  const { data: user, loading } = useUser();

  useEffect(() => {
    if (!loading && user) {
      // User is authenticated, redirect to dashboard
      window.location.href = '/dashboard';
    } else if (!loading && !user) {
      // User is not authenticated, redirect to signin
      window.location.href = '/account/signin';
    }
  }, [user, loading]);

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-indigo-100 p-4 rounded-2xl animate-pulse">
              <GraduationCap size={48} className="text-indigo-600" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Student Management System
          </h1>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return null;
}

export default MainComponent;