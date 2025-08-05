import React, { useState, useEffect } from 'react';
import { 
  CheckCircleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  StarIcon,
  UserCircleIcon,
  ChatBubbleLeftRightIcon,
  DevicePhoneMobileIcon,
  QrCodeIcon,
  CreditCardIcon,
  CalendarDaysIcon,
  BanknotesIcon
} from '@heroicons/react/24/outline';

const TaxpayerDashboard = ({ user = { name: "John Mwanza", nrc: "123456/78/9", business: "Mwanza Trading" } }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Taxpayer's current status
  const taxStatus = {
    compliance: 95,
    nextDue: "15 Feb 2024",
    daysLeft: 12,
    outstandingAmount: 0,
    lastPayment: "K2,450",
    paymentDate: "15 Jan 2024",
    filingStatus: "Up to date"
  };

  // Quick actions for taxpayers
  const quickActions = [
    {
      title: "File Monthly Return",
      description: "Quick 3-minute filing",
      icon: DocumentTextIcon,
      color: "bg-green-500",
      urgent: false,
      action: "file"
    },
    {
      title: "Make Payment",
      description: "Pay via mobile money",
      icon: DevicePhoneMobileIcon,
      color: "bg-blue-500",
      urgent: false,
      action: "pay"
    },
    {
      title: "Check Tax Status",
      description: "View your compliance",
      icon: ShieldCheckIcon,
      color: "bg-purple-500",
      urgent: false,
      action: "status"
    },
    {
      title: "Get Help",
      description: "AI assistant in your language",
      icon: ChatBubbleLeftRightIcon,
      color: "bg-orange-500",
      urgent: false,
      action: "help"
    }
  ];

  // Recent activities
  const recentActivities = [
    { type: "payment", description: "Payment of K2,450 received", date: "15 Jan 2024", status: "success" },
    { type: "filing", description: "December return filed successfully", date: "10 Jan 2024", status: "success" },
    { type: "reminder", description: "February return due in 12 days", date: "Today", status: "info" }
  ];

  const StatusCard = ({ title, value, subtitle, icon: Icon, color, trend }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        {trend && (
          <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className="text-sm font-medium text-gray-700 mb-1">{title}</p>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    </div>
  );

  const QuickActionCard = ({ title, description, icon: Icon, color, urgent, onClick }) => (
    <div 
      className={`relative bg-white rounded-xl shadow-sm border border-gray-100 p-6 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 ${urgent ? 'ring-2 ring-orange-200' : ''}`}
      onClick={onClick}
    >
      {urgent && (
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-orange-500 rounded-full animate-pulse"></div>
      )}
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        <div className="text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );

  const ActivityItem = ({ type, description, date, status }) => {
    const getIcon = () => {
      switch (type) {
        case 'payment': return <CurrencyDollarIcon className="h-5 w-5 text-green-600" />;
        case 'filing': return <DocumentTextIcon className="h-5 w-5 text-blue-600" />;
        case 'reminder': return <ClockIcon className="h-5 w-5 text-orange-600" />;
        default: return <CheckCircleIcon className="h-5 w-5 text-gray-600" />;
      }
    };

    const getStatusColor = () => {
      switch (status) {
        case 'success': return 'bg-green-100 text-green-800';
        case 'info': return 'bg-blue-100 text-blue-800';
        case 'warning': return 'bg-orange-100 text-orange-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    return (
      <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
        <div className="flex-shrink-0">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900">{description}</p>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
          {status}
        </span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">🇿🇲</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
                <p className="text-sm text-gray-600">Let's keep your taxes simple and up to date</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-600">NRC: {user.nrc}</div>
                <div className="text-xs text-gray-500">{currentTime.toLocaleDateString()}</div>
              </div>
              <UserCircleIcon className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Compliance Status Banner */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                <StarIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Excellent Compliance!</h2>
                <p className="text-green-100">You're {taxStatus.compliance}% compliant - Keep up the great work!</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{taxStatus.compliance}%</div>
              <div className="text-sm text-green-100">Compliance Score</div>
            </div>
          </div>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatusCard
            title="Next Due Date"
            value={taxStatus.nextDue}
            subtitle={`${taxStatus.daysLeft} days remaining`}
            icon={CalendarDaysIcon}
            color="bg-blue-500"
            trend="On time"
          />
          <StatusCard
            title="Outstanding Amount"
            value={taxStatus.outstandingAmount === 0 ? "K0.00" : `K${taxStatus.outstandingAmount}`}
            subtitle="All payments up to date"
            icon={BanknotesIcon}
            color="bg-green-500"
            trend="Paid"
          />
          <StatusCard
            title="Last Payment"
            value={taxStatus.lastPayment}
            subtitle={taxStatus.paymentDate}
            icon={CreditCardIcon}
            color="bg-purple-500"
          />
          <StatusCard
            title="Filing Status"
            value={taxStatus.filingStatus}
            subtitle="All returns submitted"
            icon={DocumentTextIcon}
            color="bg-orange-500"
            trend="Current"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <LightBulbIcon className="h-5 w-5 text-yellow-500 mr-2" />
                Quick Actions - Make it Easy!
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <QuickActionCard
                    key={index}
                    {...action}
                    onClick={() => console.log(`Action: ${action.action}`)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
            <div className="space-y-2">
              {recentActivities.map((activity, index) => (
                <ActivityItem key={index} {...activity} />
              ))}
            </div>
          </div>
        </div>

        {/* Encouragement Section */}
        <div className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-4">
            <HeartIcon className="h-8 w-8 text-white" />
            <div>
              <h3 className="text-xl font-bold">Thank you for being a responsible taxpayer!</h3>
              <p className="text-yellow-100">Your contributions help build a better Zambia. Every payment matters!</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TaxpayerDashboard;
