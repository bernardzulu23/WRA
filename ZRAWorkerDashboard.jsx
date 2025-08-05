import React, { useState, useEffect } from 'react';
import { 
  ClipboardDocumentListIcon,
  UserGroupIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  BellIcon,
  CalendarDaysIcon,
  MapPinIcon,
  ComputerDesktopIcon,
  PrinterIcon,
  EnvelopeIcon,
  StarIcon,
  HandThumbUpIcon
} from '@heroicons/react/24/outline';

const ZRAWorkerDashboard = ({ worker = { name: "Sarah Mulenga", id: "ZRA001", department: "Taxpayer Services", location: "Lusaka Office" } }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('tasks');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Worker's daily metrics
  const dailyMetrics = {
    tasksCompleted: 23,
    taxpayersAssisted: 18,
    callsHandled: 12,
    avgResponseTime: '2.3 min',
    satisfactionScore: 4.8,
    targetProgress: 85
  };

  // Assigned tasks
  const tasks = [
    { id: 1, type: 'verification', taxpayer: 'Mwanza Trading Ltd', description: 'Verify business registration documents', priority: 'high', dueTime: '11:30 AM', status: 'pending' },
    { id: 2, type: 'support', taxpayer: 'Chanda Enterprises', description: 'Assist with mobile money payment setup', priority: 'medium', dueTime: '2:00 PM', status: 'in-progress' },
    { id: 3, type: 'review', taxpayer: 'Banda & Sons', description: 'Review monthly return submission', priority: 'low', dueTime: '4:00 PM', status: 'pending' },
    { id: 4, type: 'call', taxpayer: 'Phiri Industries', description: 'Follow up on overdue payment', priority: 'high', dueTime: '10:00 AM', status: 'completed' }
  ];

  // Recent taxpayer interactions
  const recentInteractions = [
    { taxpayer: 'John Mwanza', type: 'phone', issue: 'Payment confirmation', time: '9:45 AM', satisfaction: 5, resolved: true },
    { taxpayer: 'Mary Banda', type: 'chat', issue: 'Filing assistance', time: '9:30 AM', satisfaction: 4, resolved: true },
    { taxpayer: 'Peter Chanda', type: 'email', issue: 'Document upload help', time: '9:15 AM', satisfaction: 5, resolved: true },
    { taxpayer: 'Grace Phiri', type: 'phone', issue: 'Tax calculation query', time: '9:00 AM', satisfaction: 4, resolved: true }
  ];

  // Quick actions for workers
  const quickActions = [
    { title: 'Search Taxpayer', icon: MagnifyingGlassIcon, color: 'bg-blue-500', action: 'search' },
    { title: 'New Support Ticket', icon: ClipboardDocumentListIcon, color: 'bg-green-500', action: 'ticket' },
    { title: 'Generate Report', icon: DocumentTextIcon, color: 'bg-purple-500', action: 'report' },
    { title: 'Send Notification', icon: BellIcon, color: 'bg-orange-500', action: 'notify' }
  ];

  const MetricCard = ({ title, value, subtitle, icon: Icon, color }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-gray-900">{value}</div>
          <div className="text-xs text-gray-500">{subtitle}</div>
        </div>
      </div>
      <div className="text-sm font-medium text-gray-700">{title}</div>
    </div>
  );

  const TaskCard = ({ task }) => {
    const getPriorityColor = (priority) => {
      switch (priority) {
        case 'high': return 'border-red-200 bg-red-50';
        case 'medium': return 'border-yellow-200 bg-yellow-50';
        case 'low': return 'border-green-200 bg-green-50';
        default: return 'border-gray-200 bg-gray-50';
      }
    };

    const getStatusIcon = (status) => {
      switch (status) {
        case 'completed': return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
        case 'in-progress': return <ClockIcon className="h-5 w-5 text-yellow-500" />;
        case 'pending': return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
        default: return <ClockIcon className="h-5 w-5 text-gray-500" />;
      }
    };

    return (
      <div className={`border rounded-lg p-4 ${getPriorityColor(task.priority)} hover:shadow-md transition-shadow cursor-pointer`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            {getStatusIcon(task.status)}
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              task.priority === 'high' ? 'bg-red-100 text-red-800' :
              task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-green-100 text-green-800'
            }`}>
              {task.priority.toUpperCase()}
            </span>
          </div>
          <span className="text-xs text-gray-500">{task.dueTime}</span>
        </div>
        <h4 className="font-semibold text-gray-900 mb-1">{task.taxpayer}</h4>
        <p className="text-sm text-gray-600 mb-3">{task.description}</p>
        <div className="flex justify-between items-center">
          <span className={`text-xs font-medium ${
            task.status === 'completed' ? 'text-green-600' :
            task.status === 'in-progress' ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {task.status.replace('-', ' ').toUpperCase()}
          </span>
          <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
            {task.status === 'completed' ? 'View Details' : 'Take Action'}
          </button>
        </div>
      </div>
    );
  };

  const InteractionCard = ({ interaction }) => {
    const getTypeIcon = (type) => {
      switch (type) {
        case 'phone': return <PhoneIcon className="h-4 w-4 text-blue-500" />;
        case 'chat': return <ChatBubbleLeftRightIcon className="h-4 w-4 text-green-500" />;
        case 'email': return <EnvelopeIcon className="h-4 w-4 text-purple-500" />;
        default: return <ComputerDesktopIcon className="h-4 w-4 text-gray-500" />;
      }
    };

    return (
      <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
        <div className="flex items-center space-x-3">
          {getTypeIcon(interaction.type)}
          <div>
            <p className="text-sm font-medium text-gray-900">{interaction.taxpayer}</p>
            <p className="text-xs text-gray-600">{interaction.issue}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-1 mb-1">
            <StarIcon className="h-3 w-3 text-yellow-400 fill-current" />
            <span className="text-xs text-gray-600">{interaction.satisfaction}</span>
          </div>
          <p className="text-xs text-gray-500">{interaction.time}</p>
        </div>
      </div>
    );
  };

  const QuickActionButton = ({ title, icon: Icon, color, onClick }) => (
    <button 
      onClick={onClick}
      className={`${color} text-white rounded-lg p-4 hover:opacity-90 transition-opacity flex flex-col items-center space-y-2`}
    >
      <Icon className="h-6 w-6" />
      <span className="text-sm font-medium">{title}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">🇿🇲</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Good morning, {worker.name}!</h1>
                <p className="text-sm text-gray-600">{worker.department} • {worker.location}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">ID: {worker.id}</div>
                <div className="text-xs text-gray-500">{currentTime.toLocaleString()}</div>
              </div>
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-gray-700">{worker.name.charAt(0)}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Daily Performance */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Today's Performance</h2>
              <p className="text-green-100">You're doing great! {dailyMetrics.targetProgress}% of daily target achieved</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{dailyMetrics.satisfactionScore}/5</div>
              <div className="text-sm text-green-100">Satisfaction Score</div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <MetricCard
            title="Tasks Completed"
            value={dailyMetrics.tasksCompleted}
            subtitle="Today"
            icon={CheckCircleIcon}
            color="bg-green-500"
          />
          <MetricCard
            title="Taxpayers Assisted"
            value={dailyMetrics.taxpayersAssisted}
            subtitle="Today"
            icon={UserGroupIcon}
            color="bg-blue-500"
          />
          <MetricCard
            title="Calls Handled"
            value={dailyMetrics.callsHandled}
            subtitle="Today"
            icon={PhoneIcon}
            color="bg-purple-500"
          />
          <MetricCard
            title="Avg Response Time"
            value={dailyMetrics.avgResponseTime}
            subtitle="This week"
            icon={ClockIcon}
            color="bg-orange-500"
          />
          <MetricCard
            title="Satisfaction Score"
            value={dailyMetrics.satisfactionScore}
            subtitle="This month"
            icon={StarIcon}
            color="bg-yellow-500"
          />
          <MetricCard
            title="Target Progress"
            value={`${dailyMetrics.targetProgress}%`}
            subtitle="Daily goal"
            icon={HandThumbUpIcon}
            color="bg-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tasks and Quick Actions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <QuickActionButton
                    key={index}
                    {...action}
                    onClick={() => console.log(`Action: ${action.action}`)}
                  />
                ))}
              </div>
            </div>

            {/* Assigned Tasks */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <ClipboardDocumentListIcon className="h-5 w-5 text-blue-500 mr-2" />
                Your Assigned Tasks
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          </div>

          {/* Recent Interactions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <ChatBubbleLeftRightIcon className="h-5 w-5 text-green-500 mr-2" />
              Recent Interactions
            </h3>
            <div className="space-y-2">
              {recentInteractions.map((interaction, index) => (
                <InteractionCard key={index} interaction={interaction} />
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium">
                View All Interactions →
              </button>
            </div>
          </div>
        </div>

        {/* Encouragement Section */}
        <div className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-4">
            <HandThumbUpIcon className="h-8 w-8 text-white" />
            <div>
              <h3 className="text-xl font-bold">Excellent work today!</h3>
              <p className="text-yellow-100">Your dedication helps make tax compliance easier for all Zambians. Keep up the great service!</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ZRAWorkerDashboard;
