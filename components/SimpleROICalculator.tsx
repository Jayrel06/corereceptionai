'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function SimpleROICalculator() {
  const [missedCalls, setMissedCalls] = useState(10);
  const [avgJobValue, setAvgJobValue] = useState(500);
  const [hoursOnAdmin, setHoursOnAdmin] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(50);

  // Calculations
  const lostRevenue = missedCalls * avgJobValue * 4; // per month
  const adminCost = hoursOnAdmin * hourlyRate * 4; // per month
  const totalLoss = lostRevenue + adminCost;
  const aiCost = 200; // AI Receptionist monthly cost
  const monthlySavings = totalLoss - aiCost;
  const yearlyROI = monthlySavings * 12;
  const roiPercentage = aiCost > 0 ? Math.round((monthlySavings / aiCost) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-slate-200">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left: Input Fields */}
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Missed calls per week
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={missedCalls}
              onChange={(e) => setMissedCalls(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between mt-2">
              <span className="text-2xl font-bold text-blue-600">{missedCalls}</span>
              <span className="text-sm text-slate-500">calls/week</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Average job value
            </label>
            <input
              type="range"
              min="100"
              max="5000"
              step="100"
              value={avgJobValue}
              onChange={(e) => setAvgJobValue(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between mt-2">
              <span className="text-2xl font-bold text-blue-600">${avgJobValue.toLocaleString()}</span>
              <span className="text-sm text-slate-500">per job</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Hours on admin per week
            </label>
            <input
              type="range"
              min="5"
              max="40"
              value={hoursOnAdmin}
              onChange={(e) => setHoursOnAdmin(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between mt-2">
              <span className="text-2xl font-bold text-blue-600">{hoursOnAdmin}</span>
              <span className="text-sm text-slate-500">hours/week</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Your hourly rate
            </label>
            <input
              type="range"
              min="25"
              max="200"
              step="5"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between mt-2">
              <span className="text-2xl font-bold text-blue-600">${hourlyRate}</span>
              <span className="text-sm text-slate-500">per hour</span>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
            <div className="text-sm font-medium text-red-700 mb-2">Your Monthly Loss</div>
            <div className="text-4xl font-bold text-red-600 mb-1">
              ${totalLoss.toLocaleString()}
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>Lost revenue: ${lostRevenue.toLocaleString()}/mo</div>
              <div>Admin costs: ${adminCost.toLocaleString()}/mo</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <div className="text-sm font-medium text-green-700 mb-2">With AI Receptionist</div>
            <div className="text-4xl font-bold text-green-600 mb-1">
              ${monthlySavings.toLocaleString()}
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>Monthly savings after $200 AI cost</div>
              <div className="font-semibold text-green-700">
                {roiPercentage}% ROI • ${yearlyROI.toLocaleString()}/year saved
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <div className="text-sm font-medium text-blue-700 mb-3">Your Investment</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Setup Fee:</span>
                <span className="font-semibold text-slate-900">$1,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Monthly Cost:</span>
                <span className="font-semibold text-slate-900">$200</span>
              </div>
              <div className="pt-2 border-t border-blue-200 flex justify-between">
                <span className="text-slate-600">Break Even:</span>
                <span className="font-bold text-blue-600">Month 1</span>
              </div>
            </div>
          </div>

          <a
            href="https://calendly.com/jasonriello-corereceptionai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all hover:-translate-y-1 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40"
          >
            Book Free Strategy Call
            <ArrowRight className="ml-2 h-5 w-5 inline" />
          </a>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-slate-200 text-center">
        <p className="text-sm text-slate-500">
          * Calculations based on industry averages. Your actual results may vary.
        </p>
      </div>
    </div>
  );
}
