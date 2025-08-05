import React, { useState } from 'react';
import TaxpayerDashboard from './TaxpayerDashboard';
import AdminDashboard from './AdminDashboard';
import ZRAWorkerDashboard from './ZRAWorkerDashboard';
import { 
  UserIcon,
  CogIcon,
  UserGroupIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';

const DashboardRouter = () => {
  const [currentUser, setCurrentUser] = useState('taxpayer');
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // User types and their configurations
  const userTypes = {
    taxpayer: {
      name: 'Taxpayer',
      description: 'Simple, user-friendly tax management',
      icon: UserIcon,
      color: 'bg-green-500',
      component: TaxpayerDashboard
    },
    admin: {
      name: 'Administrator',
      description: 'Comprehensive system management',
      icon: CogIcon,
      color: 'bg-blue-500',
      component: AdminDashboard
    },
    worker: {
      name: 'ZRA Worker',
      description: 'Efficient taxpayer assistance tools',
      icon: UserGroupIcon,
      color: 'bg-purple-500',
      component: ZRAWorkerDashboard
    }
  };

  const LoginScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-3xl">🇿🇲</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">ZRA Digital Platform</h2>
          <p className="text-gray-600">Choose your dashboard type to continue</p>
        </div>

        <div className="space-y-4">
          {Object.entries(userTypes).map(([key, userType]) => {
            const IconComponent = userType.icon;
            return (
              <button
                key={key}
                onClick={() => {
                  setCurrentUser(key);
                  setIsAuthenticated(true);
                }}
                className="w-full flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:scale-105 transition-all duration-200"
              >
                <div className={`p-3 rounded-lg ${userType.color}`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-900">{userType.name}</h3>
                  <p className="text-sm text-gray-600">{userType.description}</p>
                </div>
                <ArrowRightOnRectangleIcon className="h-5 w-5 text-gray-400" />
              </button>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            🇿🇲 Built for the Zambia Revenue Authority<br />
            Powered by AI, Blockchain & Digital Innovation
          </p>
        </div>
      </div>
    </div>
  );

  const DashboardHeader = () => {
    const currentUserType = userTypes[currentUser];
    const IconComponent = currentUserType.icon;

    return (
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${currentUserType.color}`}>
                <IconComponent className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-sm font-medium text-gray-900">{currentUserType.name} Dashboard</span>
                <span className="text-xs text-gray-500 ml-2">• Active</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* User Type Switcher */}
              <select 
                value={currentUser} 
                onChange={(e) => setCurrentUser(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {Object.entries(userTypes).map(([key, userType]) => (
                  <option key={key} value={key}>{userType.name}</option>
                ))}
              </select>
              
              <button 
                onClick={() => setIsAuthenticated(false)}
                className="text-sm text-gray-600 hover:text-gray-900 flex items-center space-x-1"
              >
                <ArrowRightOnRectangleIcon className="h-4 w-4" />
                <span>Switch User</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // If not authenticated, show login screen
  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Get the current dashboard component
  const CurrentDashboard = userTypes[currentUser].component;

  return (
    <div className="min-h-screen">
      <DashboardHeader />
      <CurrentDashboard />
    </div>
  );
};

export default DashboardRouter;
