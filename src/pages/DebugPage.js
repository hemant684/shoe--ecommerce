import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const DebugPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [users, setUsers] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Read localStorage to debug
    const storedUsers = localStorage.getItem('users');
    const storedCurrentUser = localStorage.getItem('currentUser');
    
    console.log('=== DEBUG INFO ===');
    console.log('users in localStorage:', storedUsers);
    console.log('currentUser in localStorage:', storedCurrentUser);
    console.log('Auth state - user:', user);
    console.log('Auth state - isAuthenticated:', isAuthenticated);
    
    setUsers(storedUsers ? JSON.parse(storedUsers) : null);
    setCurrentUser(storedCurrentUser ? JSON.parse(storedCurrentUser) : null);
  }, [user, isAuthenticated]);

  const testLogin = async () => {
    console.log('Testing login...');
    // You can add a test login function here
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Debug Info</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Auth State</h2>
          <pre className="bg-gray-100 p-4 rounded overflow-auto">
{JSON.stringify({
  user,
  isAuthenticated,
  currentUser
}, null, 2)}
          </pre>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">localStorage Users</h2>
          <pre className="bg-gray-100 p-4 rounded overflow-auto">
{JSON.stringify(users, null, 2)}
          </pre>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Instructions</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>Open DevTools (F12)</li>
            <li>Go to Console tab</li>
            <li>Look for "=== DEBUG INFO ===" log</li>
            <li>Try logging in with demo@example.com / demo123</li>
            <li>Watch the console for login logs</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default DebugPage;
