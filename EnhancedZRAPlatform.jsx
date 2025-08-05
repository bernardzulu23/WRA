import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon, 
  ShieldCheckIcon, 
  BoltIcon, 
  CpuChipIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  DocumentTextIcon,
  BeakerIcon,
  ArrowTrendingUpIcon,
  LinkIcon,
  ChatBubbleLeftRightIcon,
  QrCodeIcon,
  MapPinIcon,
  MicrophoneIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const EnhancedZRAPlatform = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedFeature, setSelectedFeature] = useState('dashboard');
  const [aiRiskScore, setAiRiskScore] = useState(85);
  const [revenueGrowth, setRevenueGrowth] = useState(94);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // AI-powered features
  const aiFeatures = [
    { name: 'Risk Assessment', score: 92, trend: '+5%', color: 'bg-red-500' },
    { name: 'Compliance Monitoring', score: 88, trend: '+12%', color: 'bg-blue-500' },
    { name: 'Revenue Forecasting', score: 76, trend: '+8%', color: 'bg-green-500' },
    { name: 'Fraud Detection', score: 94, trend: '+3%', color: 'bg-purple-500' }
  ];

  // Real-time metrics
  const metrics = [
    { label: 'Digital Tax Filings', value: '12,847', change: '+23%', icon: DocumentTextIcon },
    { label: 'AI Risk Assessments', value: '3,291', change: '+45%', icon: ShieldCheckIcon },
    { label: 'Blockchain Transactions', value: '8,134', change: '+67%', icon: LinkIcon },
    { label: 'Revenue Collected', value: 'K2.8M', change: '+34%', icon: CurrencyDollarIcon }
  ];

  // Language support
  const languages = ['English', 'Bemba', 'Nyanja', 'Tonga', 'Lozi', 'Kaonde', 'Lunda'];

  const FeatureCard = ({ icon: Icon, title, description, status, onClick, isActive }) => (
    <div 
      className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
        isActive 
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl transform scale-105' 
          : 'bg-white hover:bg-gray-50 border border-gray-200 hover:shadow-lg'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center mb-4">
        <Icon className={`h-8 w-8 ${isActive ? 'text-white' : 'text-blue-600'} mr-3`} />
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <p className={`text-sm mb-3 ${isActive ? 'text-blue-100' : 'text-gray-600'}`}>
        {description}
      </p>
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
        status === 'Active' 
          ? isActive ? 'bg-green-400 text-white' : 'bg-green-100 text-green-800'
          : isActive ? 'bg-yellow-400 text-gray-800' : 'bg-yellow-100 text-yellow-800'
      }`}>
        {status}
      </span>
    </div>
  );

  const MetricCard = ({ icon: Icon, label, value, change }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Icon className="h-8 w-8 text-blue-600 mr-3" />
          <div>
            <p className="text-sm text-gray-600">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
        </div>
        <span className="text-green-600 text-sm font-medium">{change}</span>
      </div>
    </div>
  );

  const AIFeatureBar = ({ name, score, trend, color }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span className="text-sm text-green-600">{trend}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${score}%` }}
        ></div>
      </div>
      <div className="text-xs text-gray-500 mt-1">{score}% accuracy</div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* AI Analytics Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <CpuChipIcon className="h-6 w-6 text-purple-600 mr-2" />
          AI-Powered Tax Administration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiFeatures.map((feature, index) => (
            <AIFeatureBar key={index} {...feature} />
          ))}
        </div>
      </div>

      {/* Blockchain & Digital Systems */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <LinkIcon className="h-6 w-6 mr-2" />
            Blockchain Integration
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Immutable Records</span>
              <span className="font-bold">8,134</span>
            </div>
            <div className="flex justify-between">
              <span>Smart Contracts</span>
              <span className="font-bold">2,847</span>
            </div>
            <div className="flex justify-between">
              <span>Digital Identities</span>
              <span className="font-bold">15,692</span>
            </div>
            <div className="w-full bg-purple-400 rounded-full h-2 mt-4">
              <div className="bg-white h-2 rounded-full" style={{ width: '87%' }}></div>
            </div>
            <p className="text-sm text-purple-100">87% reduction in fraud</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <ChartBarIcon className="h-6 w-6 text-green-600 mr-2" />
            Revenue Analytics
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-green-800 font-medium">Digital Collection Rate</span>
              <span className="text-green-600 font-bold">{revenueGrowth}%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-blue-800 font-medium">Compliance Score</span>
              <span className="text-blue-600 font-bold">{aiRiskScore}%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <span className="text-purple-800 font-medium">System Uptime</span>
              <span className="text-purple-600 font-bold">99.9%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCitizenServices = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <UserGroupIcon className="h-6 w-6 text-blue-600 mr-2" />
          Enhanced Citizen Services
        </h3>

        {/* Digital-First Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="p-4 border-2 border-dashed border-blue-300 rounded-lg text-center hover:border-blue-500 transition-colors">
            <QrCodeIcon className="h-12 w-12 text-blue-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-900 mb-2">QR Code Receipts</h4>
            <p className="text-sm text-gray-600">Instant digital receipts with blockchain verification</p>
            <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
              Generate Receipt
            </button>
          </div>

          <div className="p-4 border-2 border-dashed border-green-300 rounded-lg text-center hover:border-green-500 transition-colors">
            <DevicePhoneMobileIcon className="h-12 w-12 text-green-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-900 mb-2">Mobile Money</h4>
            <p className="text-sm text-gray-600">Integrated payment processing with all major providers</p>
            <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
              Pay Now
            </button>
          </div>

          <div className="p-4 border-2 border-dashed border-purple-300 rounded-lg text-center hover:border-purple-500 transition-colors">
            <CpuChipIcon className="h-12 w-12 text-purple-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-900 mb-2">AI Tax Calculator</h4>
            <p className="text-sm text-gray-600">Smart tax calculations with real-time updates</p>
            <button className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700">
              Calculate
            </button>
          </div>
        </div>

        {/* Business Registration Wizard */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
          <h4 className="text-lg font-bold text-gray-900 mb-4">2-Minute Business Registration</h4>
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1 bg-blue-600 h-2 rounded-full"></div>
            <div className="flex-1 bg-blue-600 h-2 rounded-full"></div>
            <div className="flex-1 bg-blue-300 h-2 rounded-full"></div>
            <div className="flex-1 bg-gray-300 h-2 rounded-full"></div>
          </div>
          <p className="text-sm text-gray-600 mb-4">Step 2 of 4: Business Details</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Business Name"
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Select Business Type</option>
              <option>Sole Proprietorship</option>
              <option>Partnership</option>
              <option>Corporation</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAIFeatures = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <BoltIcon className="h-6 w-6 text-yellow-500 mr-2" />
          Advanced AI Capabilities
        </h3>

        {/* AI Risk Assessment */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-red-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-red-800 mb-4">AI Risk Assessment</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-red-700">High Risk Taxpayers</span>
                <span className="bg-red-200 text-red-800 px-3 py-1 rounded-full text-sm font-bold">147</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-700">Anomaly Detection</span>
                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">23</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-700">Pattern Recognition</span>
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-bold">94%</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-blue-800 mb-4">Machine Learning Insights</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Evasion Patterns</span>
                <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">89% Accuracy</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Revenue Forecasting</span>
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-bold">+12% Growth</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Compliance Prediction</span>
                <span className="bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm font-bold">92% Success</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chatbot Interface */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
          <h4 className="text-lg font-bold mb-4 flex items-center">
            <ChatBubbleLeftRightIcon className="h-6 w-6 mr-2" />
            AI Tax Assistant - Multi-Language Support
          </h4>
          <div className="bg-white bg-opacity-20 rounded-lg p-4 mb-4">
            <div className="flex items-start space-x-3 mb-3">
              <div className="w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                <CpuChipIcon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm">How can I help you with your tax filing today? I speak all 7 Zambian languages!</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang, index) => (
                <span key={index} className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs">
                  {lang}
                </span>
              ))}
            </div>
          </div>
          <input
            type="text"
            placeholder="Ask me anything about taxes..."
            className="w-full p-3 rounded-lg text-gray-900 placeholder-gray-500"
          />
        </div>
      </div>
    </div>
  );

  const renderRuralOutreach = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <MapPinIcon className="h-6 w-6 text-green-600 mr-2" />
          Enhanced Rural Outreach Program
        </h3>

        {/* USSD & Solar Kiosks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-green-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-green-800 mb-4">USSD Service (*4111#)</h4>
            <div className="bg-green-600 text-white p-4 rounded-lg font-mono text-sm mb-4">
              <div>Welcome to ZRA USSD</div>
              <div>1. Check Tax Status</div>
              <div>2. Make Payment</div>
              <div>3. Register Business</div>
              <div>4. AI Tax Help</div>
              <div>5. Blockchain Verify</div>
              <div className="mt-2 text-green-200">Enter choice:</div>
            </div>
            <div className="flex justify-between text-sm text-green-700">
              <span>Active Users: 24,847</span>
              <span>99.8% Uptime</span>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-yellow-800 mb-4">Solar Kiosk Network</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-yellow-700">Active Kiosks</span>
                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">127</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-700">Offline Sync Ready</span>
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-bold">98%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-700">Rural Coverage</span>
                <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">85%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Incentive Program */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-6 text-white">
          <h4 className="text-lg font-bold mb-4">Digital Incentive Program</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
              <CurrencyDollarIcon className="h-8 w-8 mx-auto mb-2" />
              <h5 className="font-bold">Tax Rebates</h5>
              <p className="text-sm text-green-100">K2.1M distributed</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
              <AcademicCapIcon className="h-8 w-8 mx-auto mb-2" />
              <h5 className="font-bold">Tax Education</h5>
              <p className="text-sm text-green-100">15,000 trained</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
              <ShieldCheckIcon className="h-8 w-8 mx-auto mb-2" />
              <h5 className="font-bold">Compliance Rewards</h5>
              <p className="text-sm text-green-100">94% participation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderVoiceAI = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <MicrophoneIcon className="h-6 w-6 text-purple-600 mr-2" />
          Advanced Voice AI System
        </h3>

        {/* Voice Interface */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 text-white mb-6">
          <h4 className="text-lg font-bold mb-4">Multi-Language Voice Assistant</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h5 className="font-bold mb-2">Voice Recognition</h5>
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Listening in Bemba...</span>
              </div>
              <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full animate-pulse" style={{ width: '67%' }}></div>
              </div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h5 className="font-bold mb-2">Voice Synthesis</h5>
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Speaking in Nyanja...</span>
              </div>
              <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full animate-pulse" style={{ width: '89%' }}></div>
              </div>
            </div>
          </div>
          <button className="w-full bg-white text-purple-600 font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">
            🎤 Start Voice Session
          </button>
        </div>

        {/* Language Support Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
          {languages.map((language, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-blue-50 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">🗣️</div>
              <div className="text-sm font-medium text-gray-700">{language}</div>
              <div className="text-xs text-green-600 mt-1">Active</div>
            </div>
          ))}
        </div>

        {/* Voice Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-blue-800 mb-4">Tax Education Voice Lessons</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Active Lessons</span>
                <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">47</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Voice Interactions</span>
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-bold">12,450</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Learning Completion</span>
                <span className="bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm font-bold">78%</span>
              </div>
            </div>
          </div>

          <div className="bg-red-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-red-800 mb-4">Emergency Support Services</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-red-700">24/7 Hotline</span>
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-bold">Online</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-700">Voice-to-SMS</span>
                <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">2,847</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-700">Response Time</span>
                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">&lt;30s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const features = [
    {
      id: 'dashboard',
      icon: ChartBarIcon,
      title: 'AI-Powered Dashboard',
      description: 'Real-time analytics with AI insights, blockchain verification, and predictive forecasting',
      status: 'Active'
    },
    {
      id: 'citizen-services',
      icon: UserGroupIcon,
      title: 'Digital-First Services',
      description: 'Enhanced citizen services with QR receipts, mobile money, and AI tax calculations',
      status: 'Active'
    },
    {
      id: 'ai-features',
      icon: CpuChipIcon,
      title: 'AI Risk Assessment',
      description: 'Machine learning for fraud detection, compliance monitoring, and revenue forecasting',
      status: 'Active'
    },
    {
      id: 'rural-outreach',
      icon: MapPinIcon,
      title: 'Enhanced Rural Outreach',
      description: 'USSD integration, solar kiosks, offline sync, and digital incentive programs',
      status: 'Active'
    },
    {
      id: 'voice-ai',
      icon: MicrophoneIcon,
      title: 'Voice AI System',
      description: 'Multi-language voice interface with tax education and emergency support',
      status: 'Active'
    },
    {
      id: 'blockchain',
      icon: LinkIcon,
      title: 'Blockchain Integration',
      description: 'Immutable records, smart contracts, and digital identity verification',
      status: 'Active'
    }
  ];

  const renderContent = () => {
    switch(selectedFeature) {
      case 'dashboard': return renderDashboard();
      case 'citizen-services': return renderCitizenServices();
      case 'ai-features': return renderAIFeatures();
      case 'rural-outreach': return renderRuralOutreach();
      case 'voice-ai': return renderVoiceAI();
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">🇿🇲</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">ZRA Digital Revenue Collection</h1>
                  <p className="text-sm text-gray-600">Enhanced AI-Powered Tax Administration Platform</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-600">System Time</div>
                <div className="font-mono text-sm font-bold text-gray-900">
                  {currentTime.toLocaleTimeString()}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-700 font-medium">All Systems Operational</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Feature Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              status={feature.status}
              isActive={selectedFeature === feature.id}
              onClick={() => setSelectedFeature(feature.id)}
            />
          ))}
        </div>

        {/* Dynamic Content Area */}
        <div className="transition-all duration-500 ease-in-out">
          {renderContent()}
        </div>

        {/* System Integration Status */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <GlobeAltIcon className="h-6 w-6 text-blue-600 mr-2" />
            System Integration Status
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-800 font-medium">Bank Integration</span>
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              </div>
              <div className="text-sm text-green-600">Connected to 12 banks</div>
              <div className="text-xs text-green-500 mt-1">API Response: 98ms</div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-800 font-medium">Mobile Money</span>
                <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              </div>
              <div className="text-sm text-blue-600">MTN, Airtel, Zamtel</div>
              <div className="text-xs text-blue-500 mt-1">Success Rate: 99.7%</div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-purple-800 font-medium">Business Registry</span>
                <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
              </div>
              <div className="text-sm text-purple-600">PACRA Integration</div>
              <div className="text-xs text-purple-500 mt-1">Sync Status: Real-time</div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-yellow-800 font-medium">Blockchain Network</span>
                <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              </div>
              <div className="text-sm text-yellow-600">12 Nodes Active</div>
              <div className="text-xs text-yellow-500 mt-1">Block Time: 15s</div>
            </div>
          </div>
        </div>

        {/* Performance Metrics Footer */}
        <div className="mt-8 bg-gradient-to-r from-gray-900 to-blue-900 rounded-xl p-6 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">2 min</div>
              <div className="text-sm text-gray-300">Business Registration</div>
              <div className="text-xs text-green-400 mt-1">-85% improvement</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">100%</div>
              <div className="text-sm text-gray-300">Rural Coverage</div>
              <div className="text-xs text-green-400 mt-1">+70% expansion</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">99.9%</div>
              <div className="text-sm text-gray-300">System Uptime</div>
              <div className="text-xs text-green-400 mt-1">+4.9% increase</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">+94%</div>
              <div className="text-sm text-gray-300">Processing Speed</div>
              <div className="text-xs text-green-400 mt-1">Significant gain</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-700 text-center">
            <p className="text-gray-300 text-sm">
              🇿🇲 <strong>Built for the Zambia Revenue Authority</strong> •
              Powered by AI, Blockchain & Digital Innovation •
              Serving {(24847).toLocaleString()} Citizens Daily
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EnhancedZRAPlatform;

  const renderRuralOutreach = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <MapPinIcon className="h-6 w-6 text-green-600 mr-2" />
          Enhanced Rural Outreach Program
        </h3>

        {/* USSD & Solar Kiosks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-green-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-green-800 mb-4">USSD Service (*4111#)</h4>
            <div className="bg-green-600 text-white p-4 rounded-lg font-mono text-sm mb-4">
              <div>Welcome to ZRA USSD</div>
              <div>1. Check Tax Status</div>
              <div>2. Make Payment</div>
              <div>3. Register Business</div>
              <div>4. AI Tax Help</div>
              <div>5. Blockchain Verify</div>
              <div className="mt-2 text-green-200">Enter choice:</div>
            </div>
            <div className="flex justify-between text-sm text-green-700">
              <span>Active Users: 24,847</span>
              <span>99.8% Uptime</span>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-yellow-800 mb-4">Solar Kiosk Network</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-yellow-700">Active Kiosks</span>
                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">127</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-700">Offline Sync Ready</span>
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-bold">98%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-700">Rural Coverage</span>
                <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">85%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Incentive Program */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-6 text-white">
          <h4 className="text-lg font-bold mb-4">Digital Incentive Program</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
              <CurrencyDollarIcon className="h-8 w-8 mx-auto mb-2" />
              <h5 className="font-bold">Tax Rebates</h5>
              <p className="text-sm text-green-100">K2.1M distributed</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
              <AcademicCapIcon className="h-8 w-8 mx-auto mb-2" />
              <h5 className="font-bold">Tax Education</h5>
              <p className="text-sm text-green-100">15,000 trained</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
              <ShieldCheckIcon className="h-8 w-8 mx-auto mb-2" />
              <h5 className="font-bold">Compliance Rewards</h5>
              <p className="text-sm text-green-100">94% participation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
