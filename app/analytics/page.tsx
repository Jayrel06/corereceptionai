'use client';

import { useState, useEffect } from 'react';
import {
  getAllEvents,
  getAnalyticsSummary,
  getEventsByType,
  getConversionFunnel,
  getTopPages,
  exportToCSV,
  exportToJSON,
  clearAllData,
  getStorageUsage,
  logPageView,
} from '@/lib/selfHostedAnalytics';
import {
  BarChart3,
  TrendingUp,
  Users,
  MousePointerClick,
  Download,
  Trash2,
  Eye,
  EyeOff,
  LogOut,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';

const ANALYTICS_PASSWORD = process.env.NEXT_PUBLIC_ANALYTICS_PASSWORD || 'corereceptionai2025';

export default function AnalyticsDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [summary, setSummary] = useState<ReturnType<typeof getAnalyticsSummary> | null>(null);
  const [funnel, setFunnel] = useState<ReturnType<typeof getConversionFunnel>>([]);
  const [eventsByType, setEventsByType] = useState<Record<string, number>>({});
  const [topPages, setTopPages] = useState<ReturnType<typeof getTopPages>>([]);
  const [storageUsage, setStorageUsage] = useState(0);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Load data
  const loadData = () => {
    const summaryData = getAnalyticsSummary();
    setSummary(summaryData);
    setFunnel(getConversionFunnel());
    setEventsByType(getEventsByType());
    setTopPages(getTopPages());
    setStorageUsage(getStorageUsage());
  };

  // Check authentication on mount
  useEffect(() => {
    const authStatus = sessionStorage.getItem('analytics_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      loadData();
      logPageView();
    }
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    if (!isAuthenticated || !autoRefresh) return;

    const interval = setInterval(() => {
      loadData();
    }, 30000);

    return () => clearInterval(interval);
  }, [isAuthenticated, autoRefresh]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ANALYTICS_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('analytics_authenticated', 'true');
      loadData();
      logPageView();
    } else {
      alert('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('analytics_authenticated');
    setPassword('');
  };

  const handleExportCSV = () => {
    const csv = exportToCSV();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-export-${new Date().toISOString()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const json = exportToJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-export-${new Date().toISOString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    if (
      confirm(
        'Are you sure you want to clear all analytics data? This action cannot be undone.'
      )
    ) {
      clearAllData();
      loadData();
    }
  };

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy via-navy-light to-teal/20 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-navy mb-2">Analytics Dashboard</h1>
          <p className="text-slate-600 mb-6">Enter password to access analytics</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-navy mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal focus:outline-none pr-12"
                  placeholder="Enter password"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-teal-bright text-white rounded-lg font-bold hover:bg-teal-dark transition-all"
            >
              Access Dashboard
            </button>
          </form>

          <p className="text-xs text-slate-500 mt-4 text-center">
            Default password: corereceptionai2025
          </p>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-teal animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading analytics data...</p>
        </div>
      </div>
    );
  }

  const recentEvents = summary.events.slice(-50).reverse();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-navy">Analytics Dashboard</h1>
              <p className="text-sm text-slate-600">Real-time website analytics</p>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="rounded accent-teal"
                />
                Auto-refresh (30s)
              </label>
              <button
                onClick={loadData}
                className="p-2 text-slate-600 hover:text-teal transition-colors"
                title="Refresh now"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-navy transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            icon={<BarChart3 className="w-6 h-6 text-teal" />}
            title="Total Events"
            value={summary.totalEvents.toLocaleString()}
            subtitle="All time"
          />
          <MetricCard
            icon={<Users className="w-6 h-6 text-teal" />}
            title="Unique Sessions"
            value={summary.uniqueSessions.toLocaleString()}
            subtitle="30-min timeout"
          />
          <MetricCard
            icon={<TrendingUp className="w-6 h-6 text-teal" />}
            title="Conversion Rate"
            value={`${summary.conversionRate.toFixed(1)}%`}
            subtitle="Calendly opens / sessions"
          />
          <MetricCard
            icon={<MousePointerClick className="w-6 h-6 text-teal" />}
            title="Top Event"
            value={summary.topEventType}
            subtitle="Most frequent"
          />
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-navy mb-4">Conversion Funnel</h2>
          <div className="space-y-3">
            {funnel.map((step, index) => {
              const maxCount = funnel[0]?.count || 1;
              const widthPercentage = (step.count / maxCount) * 100;
              const isDropoff =
                index > 0 && step.percentage < funnel[index - 1].percentage - 10;

              return (
                <div key={step.step}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-navy">{step.step}</span>
                    <span className="text-sm text-slate-600">
                      {step.count} ({step.percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full h-8 bg-slate-100 rounded-lg overflow-hidden relative">
                    <div
                      className={`h-full ${isDropoff ? 'bg-amber-500' : 'bg-teal'} transition-all duration-500`}
                      style={{ width: `${widthPercentage}%` }}
                    />
                    {isDropoff && (
                      <div className="absolute right-2 top-1/2 -translate-y-1/2">
                        <span title="Significant drop-off">
                          <AlertCircle className="w-4 h-4 text-white" />
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Events by Type */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-navy mb-4">Events by Type</h2>
            <div className="space-y-3">
              {Object.entries(eventsByType)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 10)
                .map(([type, count]) => {
                  const total = Object.values(eventsByType).reduce((sum, c) => sum + c, 0);
                  const percentage = (count / total) * 100;

                  return (
                    <div key={type}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-navy truncate">{type}</span>
                        <span className="text-sm text-slate-600">
                          {count} ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-teal transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
            {Object.keys(eventsByType).length === 0 && (
              <p className="text-center text-slate-500 py-8">No events tracked yet</p>
            )}
          </div>

          {/* Top Pages */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-navy mb-4">Top Pages</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-slate-200">
                    <th className="pb-2 text-sm font-semibold text-navy">Page</th>
                    <th className="pb-2 text-sm font-semibold text-navy text-right">Views</th>
                    <th className="pb-2 text-sm font-semibold text-navy text-right">Conv.</th>
                    <th className="pb-2 text-sm font-semibold text-navy text-right">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {topPages.map((page, index) => (
                    <tr key={index} className="border-b border-slate-100">
                      <td className="py-2 text-sm text-navy truncate max-w-[200px]">
                        {page.path}
                      </td>
                      <td className="py-2 text-sm text-slate-600 text-right">{page.views}</td>
                      <td className="py-2 text-sm text-slate-600 text-right">
                        {page.conversions}
                      </td>
                      <td className="py-2 text-sm font-semibold text-teal text-right">
                        {page.conversionRate.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {topPages.length === 0 && (
              <p className="text-center text-slate-500 py-8">No page views tracked yet</p>
            )}
          </div>
        </div>

        {/* Recent Events Log */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-navy mb-4">Recent Events (Last 50)</h2>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {recentEvents.map((event) => (
              <details key={event.id} className="group">
                <summary className="cursor-pointer p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors list-none">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-slate-500">
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </span>
                      <span className="text-sm font-medium text-navy">{event.eventType}</span>
                    </div>
                    <span className="text-xs text-slate-400">{event.sessionId.slice(0, 12)}...</span>
                  </div>
                </summary>
                <div className="mt-2 p-3 bg-slate-100 rounded-lg text-xs">
                  <pre className="whitespace-pre-wrap text-slate-700">
                    {JSON.stringify(event.properties, null, 2)}
                  </pre>
                </div>
              </details>
            ))}
          </div>
          {recentEvents.length === 0 && (
            <p className="text-center text-slate-500 py-8">No events logged yet</p>
          )}
        </div>

        {/* Export & Danger Zone */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Export Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-navy mb-4">Export Data</h2>
            <div className="space-y-3">
              <button
                onClick={handleExportCSV}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 border-2 border-teal text-teal rounded-lg font-semibold hover:bg-teal hover:text-white transition-all"
              >
                <Download className="w-5 h-5" />
                <span>Export to CSV</span>
              </button>
              <button
                onClick={handleExportJSON}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 border-2 border-teal text-teal rounded-lg font-semibold hover:bg-teal hover:text-white transition-all"
              >
                <Download className="w-5 h-5" />
                <span>Export to JSON</span>
              </button>
              <p className="text-xs text-slate-500 text-center">
                {summary.totalEvents} events • {(new Blob([exportToJSON()]).size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-xl shadow-md p-6 border-2 border-red-200">
            <h2 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h2>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-1">Storage Usage</p>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1">
                  <div
                    className={`h-full ${storageUsage > 80 ? 'bg-red-500' : 'bg-teal'} transition-all`}
                    style={{ width: `${Math.min(storageUsage, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">{storageUsage.toFixed(1)}% of 5MB limit</p>
              </div>
              <button
                onClick={handleClearData}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all"
              >
                <Trash2 className="w-5 h-5" />
                <span>Clear All Data</span>
              </button>
              <p className="text-xs text-red-600 text-center">
                WARNING: This action is permanent and cannot be undone
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon,
  title,
  value,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <h3 className="text-sm font-semibold text-slate-600">{title}</h3>
      </div>
      <p className="text-3xl font-bold text-navy mb-1">{value}</p>
      <p className="text-xs text-slate-500">{subtitle}</p>
    </div>
  );
}
