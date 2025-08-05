import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon,
  UsersIcon,
  CurrencyDollarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  BanknotesIcon,
  UserGroupIcon,
  MapPinIcon,
  PhoneIcon,
  ComputerDesktopIcon,
  AdjustmentsHorizontalIcon,
  BellIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

const AdminDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedTimeframe, setSelectedTimeframe] = useState('today');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Admin metrics
  const metrics = {
    totalRevenue: { value: 'K45.2M', change: '+12.5%', trend: 'up' },
    activeTaxpayers: { value: '24,847', change: '+8.3%', trend: 'up' },
    complianceRate: { value: '87.2%', change: '+5.1%', trend: 'up' },
    pendingReturns: { value: '1,234', change: '-15.2%', trend: 'down' },
    systemUptime: { value: '99.9%', change: '+0.1%', trend: 'up' },
    aiAccuracy: { value: '94.2%', change: '+2.3%', trend: 'up' }
  };

  // Recent alerts
  const alerts = [
    { type: 'high', message: 'Large payment anomaly detected - K500K from ABC Corp', time: '5 min ago' },
    { type: 'medium', message: '15 taxpayers missed filing deadline', time: '1 hour ago' },
    { type: 'low', message: 'System maintenance scheduled for tonight', time: '2 hours ago' },
    { type: 'info', message: 'New AI model deployed successfully', time: '3 hours ago' }
  ];

  // Top performing regions
  const regions = [
    { name: 'Lusaka', revenue: 'K18.5M', compliance: '92%', growth: '+15%' },
    { name: 'Copperbelt', revenue: 'K12.3M', compliance: '89%', growth: '+8%' },
    { name: 'Southern', revenue: 'K8.7M', compliance: '85%', growth: '+12%' },
    { name: 'Eastern', revenue: 'K5.9M', compliance: '83%', growth: '+6%' }
  ];

  // Recent taxpayer activities
  const recentActivities = [
    { taxpayer: 'Mwanza Trading Ltd', action: 'Filed monthly return', amount: 'K12,500', time: '2 min ago', status: 'success' },
    { taxpayer: 'Chanda Enterprises', action: 'Made payment', amount: 'K8,750', time: '5 min ago', status: 'success' },
    { taxpayer: 'Banda & Sons', action: 'Registered business', amount: '-', time: '10 min ago', status: 'pending' },
    { taxpayer: 'Phiri Industries', action: 'Updated details', amount: '-', time: '15 min ago', status: 'success' }
  ];

  const MetricCard = ({ title, value, change, trend, icon: Icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="flex items-center space-x-1">
          {trend === 'up' ? (
            <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />
          ) : (
            <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />
          )}
          <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {change}
          </span>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className="text-sm text-gray-600">{title}</p>
      </div>
    </div>
  );

  const AlertItem = ({ type, message, time }) => {
    const getAlertColor = () => {
      switch (type) {
        case 'high': return 'border-red-200 bg-red-50';
        case 'medium': return 'border-yellow-200 bg-yellow-50';
        case 'low': return 'border-blue-200 bg-blue-50';
        default: return 'border-gray-200 bg-gray-50';
      }
    };

    const getAlertIcon = () => {
      switch (type) {
        case 'high': return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
        case 'medium': return <ClockIcon className="h-5 w-5 text-yellow-500" />;
        case 'low': return <CheckCircleIcon className="h-5 w-5 text-blue-500" />;
        default: return <BellIcon className="h-5 w-5 text-gray-500" />;
      }
    };

    return (
      <div className={`border rounded-lg p-4 ${getAlertColor()}`}>
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            {getAlertIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900">{message}</p>
            <p className="text-xs text-gray-500 mt-1">{time}</p>
          </div>
          <div className="flex space-x-2">
            <button className="text-gray-400 hover:text-gray-600">
              <EyeIcon className="h-4 w-4" />
            </button>
            <button className="text-gray-400 hover:text-gray-600">
              <PencilIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const RegionCard = ({ name, revenue, compliance, growth }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-gray-900">{name}</h4>
        <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
          {growth}
        </span>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Revenue</span>
          <span className="text-sm font-medium text-gray-900">{revenue}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Compliance</span>
          <span className="text-sm font-medium text-gray-900">{compliance}</span>
        </div>
      </div>
    </div>
  );

  const ActivityItem = ({ taxpayer, action, amount, time, status }) => (
    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{taxpayer}</p>
        <p className="text-xs text-gray-600">{action}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">{amount}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
      <div className="ml-3">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          status === 'success' ? 'bg-green-100 text-green-800' : 
          status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
          'bg-gray-100 text-gray-800'
        }`}>
          {status}
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">🇿🇲</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ZRA Admin Dashboard</h1>
                <p className="text-sm text-gray-600">Comprehensive tax administration control center</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={selectedTimeframe} 
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">{currentTime.toLocaleDateString()}</div>
                <div className="text-xs text-gray-500">{currentTime.toLocaleTimeString()}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          <MetricCard
            title="Total Revenue"
            value={metrics.totalRevenue.value}
            change={metrics.totalRevenue.change}
            trend={metrics.totalRevenue.trend}
            icon={CurrencyDollarIcon}
            color="bg-green-500"
          />
          <MetricCard
            title="Active Taxpayers"
            value={metrics.activeTaxpayers.value}
            change={metrics.activeTaxpayers.change}
            trend={metrics.activeTaxpayers.trend}
            icon={UsersIcon}
            color="bg-blue-500"
          />
          <MetricCard
            title="Compliance Rate"
            value={metrics.complianceRate.value}
            change={metrics.complianceRate.change}
            trend={metrics.complianceRate.trend}
            icon={ShieldCheckIcon}
            color="bg-purple-500"
          />
          <MetricCard
            title="Pending Returns"
            value={metrics.pendingReturns.value}
            change={metrics.pendingReturns.change}
            trend={metrics.pendingReturns.trend}
            icon={DocumentTextIcon}
            color="bg-orange-500"
          />
          <MetricCard
            title="System Uptime"
            value={metrics.systemUptime.value}
            change={metrics.systemUptime.change}
            trend={metrics.systemUptime.trend}
            icon={ComputerDesktopIcon}
            color="bg-indigo-500"
          />
          <MetricCard
            title="AI Accuracy"
            value={metrics.aiAccuracy.value}
            change={metrics.aiAccuracy.change}
            trend={metrics.aiAccuracy.trend}
            icon={CpuChipIcon}
            color="bg-pink-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Alerts & Notifications */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <BellIcon className="h-5 w-5 text-red-500 mr-2" />
                Recent Alerts & Notifications
              </h3>
              <div className="space-y-4">
                {alerts.map((alert, index) => (
                  <AlertItem key={index} {...alert} />
                ))}
              </div>
            </div>

            {/* Regional Performance */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <MapPinIcon className="h-5 w-5 text-blue-500 mr-2" />
                Regional Performance
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {regions.map((region, index) => (
                  <RegionCard key={index} {...region} />
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <ClockIcon className="h-5 w-5 text-green-500 mr-2" />
              Live Taxpayer Activity
            </h3>
            <div className="space-y-2">
              {recentActivities.map((activity, index) => (
                <ActivityItem key={index} {...activity} />
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium">
                View All Activities →
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
