'use client';

import { useState, useEffect } from 'react';
import {
  getAllActiveTests,
  getTestSummary,
  pauseTest,
  completeTest,
  resetTest,
  exportTestResultsCSV,
  type ABTestSummary,
} from '@/lib/abtest';
import { logPageView } from '@/lib/selfHostedAnalytics';
import {
  Award,
  TrendingUp,
  Pause,
  Play,
  CheckCircle,
  RotateCcw,
  Download,
  Eye,
  EyeOff,
  LogOut,
  AlertTriangle,
  Clock,
} from 'lucide-react';

const ANALYTICS_PASSWORD = process.env.NEXT_PUBLIC_ANALYTICS_PASSWORD || 'corereceptionai2025';

export default function ABTestDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [testSummaries, setTestSummaries] = useState<ABTestSummary[]>([]);
  const [loading, setLoading] = useState(true);

  // Load test data
  const loadData = () => {
    const activeTests = getAllActiveTests();
    const summaries = activeTests
      .map((test) => getTestSummary(test.name))
      .filter((s): s is ABTestSummary => s !== null);
    setTestSummaries(summaries);
    setLoading(false);
  };

  // Check authentication on mount
  useEffect(() => {
    const authStatus = sessionStorage.getItem('analytics_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      loadData();
      logPageView();
    } else {
      setLoading(false);
    }
  }, []);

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

  const handlePause = (testName: string) => {
    pauseTest(testName);
    loadData();
  };

  const handleComplete = (testName: string, winner: 'A' | 'B') => {
    if (confirm(`Mark variant ${winner} as the winner and complete this test?`)) {
      completeTest(testName, winner);
      loadData();
    }
  };

  const handleReset = (testName: string) => {
    if (
      confirm(
        'Are you sure you want to reset this test? All data will be permanently deleted.'
      )
    ) {
      resetTest(testName);
      loadData();
    }
  };

  const handleExport = (testName: string) => {
    const csv = exportTestResultsCSV(testName);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abtest-${testName}-${new Date().toISOString()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy via-navy-light to-teal/20 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-navy mb-2">A/B Test Dashboard</h1>
          <p className="text-slate-600 mb-6">Enter password to access test results</p>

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

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading test data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-navy">A/B Test Results</h1>
              <p className="text-sm text-slate-600">Statistical analysis of active tests</p>
            </div>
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

      <div className="max-w-7xl mx-auto px-6 py-8">
        {testSummaries.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <AlertTriangle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-navy mb-2">No Active Tests</h2>
            <p className="text-slate-600">
              No A/B tests are currently running. Tests are configured in lib/abtest.ts
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {testSummaries.map((summary) => (
              <TestResultCard
                key={summary.testName}
                summary={summary}
                onPause={() => handlePause(summary.testName)}
                onComplete={(winner) => handleComplete(summary.testName, winner)}
                onReset={() => handleReset(summary.testName)}
                onExport={() => handleExport(summary.testName)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TestResultCard({
  summary,
  onPause,
  onComplete,
  onReset,
  onExport,
}: {
  summary: ABTestSummary;
  onPause: () => void;
  onComplete: (winner: 'A' | 'B') => void;
  onReset: () => void;
  onExport: () => void;
}) {
  const totalImpressions = summary.variantA.impressions + summary.variantB.impressions;
  const totalConversions = summary.variantA.conversions + summary.variantB.conversions;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Test Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy mb-1">{summary.test.description}</h2>
          <p className="text-sm text-slate-600">
            Started: {new Date(summary.test.startDate).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              summary.test.status === 'active'
                ? 'bg-green-100 text-green-700'
                : summary.test.status === 'paused'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-slate-100 text-slate-700'
            }`}
          >
            {summary.test.status}
          </span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Total Impressions</p>
          <p className="text-2xl font-bold text-navy">{totalImpressions}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Total Conversions</p>
          <p className="text-2xl font-bold text-navy">{totalConversions}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-sm text-slate-600 mb-1">Status</p>
          <p className="text-2xl font-bold text-navy">
            {summary.needsMoreData ? 'Collecting Data' : summary.significant ? 'Complete' : 'Running'}
          </p>
        </div>
      </div>

      {/* Variant Comparison */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Variant A */}
        <VariantCard
          variant="A"
          impressions={summary.variantA.impressions}
          conversions={summary.variantA.conversions}
          conversionRate={summary.variantA.conversionRate}
          isWinner={summary.winner === 'A'}
        />

        {/* Variant B */}
        <VariantCard
          variant="B"
          impressions={summary.variantB.impressions}
          conversions={summary.variantB.conversions}
          conversionRate={summary.variantB.conversionRate}
          isWinner={summary.winner === 'B'}
        />
      </div>

      {/* Statistical Significance */}
      <div className="bg-slate-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-navy">Statistical Analysis</h3>
          {summary.significant ? (
            <span className="flex items-center gap-1 text-green-600 text-sm font-semibold">
              <CheckCircle className="w-4 h-4" />
              Significant
            </span>
          ) : summary.needsMoreData ? (
            <span className="flex items-center gap-1 text-slate-500 text-sm font-semibold">
              <Clock className="w-4 h-4" />
              Need More Data
            </span>
          ) : (
            <span className="flex items-center gap-1 text-yellow-600 text-sm font-semibold">
              <TrendingUp className="w-4 h-4" />
              Trending
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-600 mb-1">Confidence Level</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${summary.confidence >= 95 ? 'bg-green-500' : summary.confidence >= 80 ? 'bg-yellow-500' : 'bg-slate-400'} transition-all`}
                  style={{ width: `${Math.min(summary.confidence, 100)}%` }}
                />
              </div>
              <span className="text-sm font-bold text-navy">{summary.confidence.toFixed(1)}%</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {summary.confidence >= 95
                ? '✓ High confidence'
                : summary.confidence >= 80
                  ? 'WARNING: Moderate confidence'
                  : '○ Low confidence'}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-600 mb-1">Sample Size Progress</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal transition-all"
                  style={{
                    width: `${Math.min((totalConversions / 100) * 100, 100)}%`,
                  }}
                />
              </div>
              <span className="text-sm font-bold text-navy">{totalConversions}/100</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {summary.sampleSizeNeeded > 0
                ? `Need ${summary.sampleSizeNeeded} more conversions`
                : '✓ Sample size reached'}
            </p>
          </div>
        </div>

        {summary.daysRemaining < 999 && (
          <div className="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-700">
            <p>
              <strong>Estimated time to significance:</strong> ~{summary.daysRemaining} days at current
              conversion rate
            </p>
          </div>
        )}
      </div>

      {/* Winner Badge */}
      {summary.winner && summary.significant && (
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-bold text-green-700">
              Winner: Variant {summary.winner}
            </h3>
          </div>
          <p className="text-sm text-green-700">
            Variant {summary.winner} shows a statistically significant improvement with{' '}
            {summary.confidence.toFixed(1)}% confidence.
          </p>
        </div>
      )}

      {/* Test Controls */}
      <div className="flex items-center gap-3">
        {summary.test.status === 'active' && (
          <button
            onClick={onPause}
            className="flex items-center gap-2 px-4 py-2 border-2 border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-all"
          >
            <Pause className="w-4 h-4" />
            <span>Pause</span>
          </button>
        )}

        {summary.test.status === 'paused' && (
          <button
            onClick={onPause}
            className="flex items-center gap-2 px-4 py-2 border-2 border-teal text-teal rounded-lg font-semibold hover:bg-teal hover:text-white transition-all"
          >
            <Play className="w-4 h-4" />
            <span>Resume</span>
          </button>
        )}

        {summary.winner && summary.significant && (
          <>
            <button
              onClick={() => onComplete('A')}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-all"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Complete with A</span>
            </button>
            <button
              onClick={() => onComplete('B')}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-all"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Complete with B</span>
            </button>
          </>
        )}

        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 border-2 border-teal text-teal rounded-lg font-semibold hover:bg-teal hover:text-white transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 border-2 border-red-300 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-all ml-auto"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}

function VariantCard({
  variant,
  impressions,
  conversions,
  conversionRate,
  isWinner,
}: {
  variant: 'A' | 'B';
  impressions: number;
  conversions: number;
  conversionRate: number;
  isWinner: boolean;
}) {
  return (
    <div
      className={`rounded-lg p-6 ${
        isWinner
          ? 'bg-green-50 border-2 border-green-300'
          : 'bg-slate-50 border-2 border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-navy">Variant {variant}</h3>
        {isWinner && <Award className="w-6 h-6 text-green-600" />}
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-sm text-slate-600 mb-1">Impressions</p>
          <p className="text-2xl font-bold text-navy">{impressions.toLocaleString()}</p>
        </div>

        <div>
          <p className="text-sm text-slate-600 mb-1">Conversions</p>
          <p className="text-2xl font-bold text-navy">{conversions.toLocaleString()}</p>
        </div>

        <div>
          <p className="text-sm text-slate-600 mb-1">Conversion Rate</p>
          <p className="text-3xl font-bold text-teal">{conversionRate.toFixed(2)}%</p>
        </div>
      </div>
    </div>
  );
}
