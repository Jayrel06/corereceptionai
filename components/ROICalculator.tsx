'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calculator, Calendar, Mail, ChevronDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { trackEvent } from '@/lib/analytics';
import { logEvent } from '@/lib/selfHostedAnalytics';

interface ROICalculatorProps {
  onBookCall?: () => void;
}

interface IndustryData {
  avgJob: number;
  conversion: number;
  multiplier: number;
}

const industries: Record<string, IndustryData> = {
  hvac: { avgJob: 4500, conversion: 22, multiplier: 1.2 },
  roofing: { avgJob: 8000, conversion: 18, multiplier: 1.5 },
  plumbing: { avgJob: 600, conversion: 25, multiplier: 0.8 },
  legal: { avgJob: 3500, conversion: 15, multiplier: 1.3 },
  contractor: { avgJob: 12000, conversion: 20, multiplier: 1.8 },
  other: { avgJob: 2500, conversion: 20, multiplier: 1.0 },
};

const industryLabels: Record<string, string> = {
  hvac: 'HVAC',
  roofing: 'Roofing',
  plumbing: 'Plumbing',
  legal: 'Legal',
  contractor: 'General Contractor',
  other: 'Other Service Business',
};

export default function ROICalculator({ onBookCall }: ROICalculatorProps = {}) {
  const [industry, setIndustry] = useState<string>('hvac');
  const [avgJobValue, setAvgJobValue] = useState<number>(4500);
  const [monthlyCall, setMonthlyCalls] = useState<number>(20);
  const [voicemailPercent, setVoicemailPercent] = useState<number>(50);
  const [websiteVisitors, setWebsiteVisitors] = useState<number>(500);
  const [currentConversion, setCurrentConversion] = useState<number>(2);
  const [adminHours, setAdminHours] = useState<number>(15);
  const [hourlyValue, setHourlyValue] = useState<number>(75);
  const [calculatorStarted, setCalculatorStarted] = useState<boolean>(false);

  const handleIndustryChange = (newIndustry: string) => {
    // Track first interaction with calculator
    if (!calculatorStarted) {
      setCalculatorStarted(true);
      trackEvent('roi_calculator_start', { industry: newIndustry });
      logEvent('roi_calculator_start', { industry: newIndustry });
    }

    setIndustry(newIndustry);
    const data = industries[newIndustry];
    setAvgJobValue(data.avgJob);
  };

  // Calculations
  const industryData = industries[industry];

  // Lost Revenue from Missed Calls
  const missedCallsPerMonth = (monthlyCall * voicemailPercent) / 100;
  const potentialCustomersFromCalls = (missedCallsPerMonth * industryData.conversion) / 100;
  const monthlyLostRevenue = potentialCustomersFromCalls * avgJobValue * industryData.multiplier;
  const annualLostRevenue = monthlyLostRevenue * 12;

  // Website Opportunity
  const currentConversionsPerMonth = (websiteVisitors * currentConversion) / 100;
  const optimizedConversionsPerMonth = (websiteVisitors * 6) / 100; // 6% with AI chat
  const additionalConversions = optimizedConversionsPerMonth - currentConversionsPerMonth;
  const additionalCustomersPerMonth = (additionalConversions * industryData.conversion) / 100;
  const monthlyAdditionalRevenue = additionalCustomersPerMonth * avgJobValue;
  const annualWebsiteOpportunity = monthlyAdditionalRevenue * 12;

  // Time Saved Value
  const weeklySavedHours = adminHours * 0.7; // conservative
  const monthlySavedValue = weeklySavedHours * 4.3 * hourlyValue;
  const annualTimeSavedValue = monthlySavedValue * 12;

  // Total Opportunity
  const totalOpportunity = annualLostRevenue + annualWebsiteOpportunity + annualTimeSavedValue;

  // Investment
  const websiteInvestment = 2000;
  const aiReceptionistInvestment = 3400; // $1K setup + $200 * 12
  const customBuildInvestment = 7500;
  const totalInvestment = websiteInvestment + aiReceptionistInvestment + customBuildInvestment;

  // ROI
  const netROI = totalOpportunity - totalInvestment;
  const roiPercentage = ((netROI / totalInvestment) * 100).toFixed(0);
  const breakEvenMonths = Math.ceil(totalInvestment / (totalOpportunity / 12));

  // Capped values for display (credibility)
  const displayROI = Number(roiPercentage) > 800 ? '800+' : roiPercentage;
  const displayOpportunity = totalOpportunity > 500000
    ? '$500K+'
    : `$${Math.round(totalOpportunity).toLocaleString()}`;
  const displayBreakEven = breakEvenMonths < 1 ? '1 month' : `${breakEvenMonths} months`;

  // Chart data
  const chartData = [
    {
      name: 'Opportunity',
      value: Math.round(totalOpportunity),
    },
    {
      name: 'Investment',
      value: totalInvestment,
    },
  ];

  return (
    <section id="calculator" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">
      <div className="max-w-container mx-auto px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Calculate Your Automation ROI
          </h2>
          <p className="text-lg md:text-xl text-slate-600">
            See exactly how much revenue you're leaving on the table—and what AI could recover.
          </p>
        </div>

        {/* Calculator */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Inputs */}
          <div className="space-y-6">
            {/* Industry Selector */}
            <div>
              <label htmlFor="industry" className="block text-sm font-semibold text-slate-900 mb-2">
                Industry
              </label>
              <div className="relative">
                <select
                  id="industry"
                  value={industry}
                  onChange={(e) => handleIndustryChange(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal-500 focus:outline-none appearance-none bg-white text-slate-900 font-medium"
                >
                  {Object.keys(industries).map((key) => (
                    <option key={key} value={key}>
                      {industryLabels[key]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">Your Current Situation:</h3>

              {/* Average Job Value */}
              <div>
                <label htmlFor="avgJob" className="block text-sm font-semibold text-slate-900 mb-2">
                  Average job value
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                  <input
                    id="avgJob"
                    type="number"
                    value={avgJobValue}
                    onChange={(e) => setAvgJobValue(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Monthly Inbound Calls */}
              <div>
                <label htmlFor="calls" className="block text-sm font-semibold text-slate-900 mb-2">
                  Monthly inbound calls
                </label>
                <input
                  id="calls"
                  type="number"
                  value={monthlyCall}
                  onChange={(e) => setMonthlyCalls(Number(e.target.value))}
                  placeholder="e.g., 150"
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal-500 focus:outline-none"
                />
              </div>

              {/* Voicemail Percentage */}
              <div>
                <label htmlFor="voicemail" className="block text-sm font-semibold text-slate-900 mb-2">
                  Calls that go to voicemail: {voicemailPercent}%
                </label>
                <input
                  id="voicemail"
                  type="range"
                  min="0"
                  max="100"
                  value={voicemailPercent}
                  onChange={(e) => setVoicemailPercent(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal"
                />
              </div>

              {/* Website Visitors */}
              <div>
                <label htmlFor="visitors" className="block text-sm font-semibold text-slate-900 mb-2">
                  Website visitors per month
                </label>
                <input
                  id="visitors"
                  type="number"
                  value={websiteVisitors}
                  onChange={(e) => setWebsiteVisitors(Number(e.target.value))}
                  placeholder="e.g., 500"
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal-500 focus:outline-none"
                />
              </div>

              {/* Current Conversion Rate */}
              <div>
                <label htmlFor="conversion" className="block text-sm font-semibold text-slate-900 mb-2">
                  Current website conversion rate: {currentConversion}%
                </label>
                <input
                  id="conversion"
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={currentConversion}
                  onChange={(e) => setCurrentConversion(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal"
                />
                <p className="text-xs text-slate-500 mt-1">Most service sites: 1-3%</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">Your Time & Costs:</h3>

              {/* Admin Hours */}
              <div>
                <label htmlFor="admin" className="block text-sm font-semibold text-slate-900 mb-2">
                  Hours/week on admin tasks
                </label>
                <input
                  id="admin"
                  type="number"
                  value={adminHours}
                  onChange={(e) => setAdminHours(Number(e.target.value))}
                  placeholder="e.g., 15"
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal-500 focus:outline-none"
                />
              </div>

              {/* Hourly Value */}
              <div>
                <label htmlFor="hourly" className="block text-sm font-semibold text-slate-900 mb-2">
                  Hourly value of your time
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                  <input
                    id="hourly"
                    type="number"
                    value={hourlyValue}
                    onChange={(e) => setHourlyValue(Number(e.target.value))}
                    placeholder="e.g., 75"
                    className="w-full pl-8 pr-4 py-3 border-2 border-slate-300 rounded-lg focus:border-teal-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Results */}
          <div className="bg-white border-2 border-teal-500 rounded-xl p-8 shadow-lg space-y-6">
            {/* Big Number */}
            <div className="text-center pb-6 border-b border-slate-200">
              <p className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">
                {displayOpportunity}
              </p>
              <p className="text-xl text-slate-900 font-semibold">Annual Opportunity</p>
              <p className="text-2xl text-slate-900 font-bold mt-2">{displayROI}% ROI in 12 months</p>
            </div>

            {/* Breakdown */}
            <div className="space-y-4">
              <details className="group">
                <summary className="cursor-pointer font-semibold text-slate-900 hover:text-teal-600 transition-colors list-none flex items-center justify-between">
                  <span>Lost Revenue from Missed Calls</span>
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="mt-3 pl-4 space-y-1 text-sm text-slate-600">
                  <p>Missed calls/month: {Math.round(missedCallsPerMonth)}</p>
                  <p>Potential customers: {Math.round(potentialCustomersFromCalls)}</p>
                  <p>Monthly lost revenue: ${Math.round(monthlyLostRevenue).toLocaleString()}</p>
                  <p className="font-bold text-emerald-600 text-base pt-2">
                    Annual Lost Revenue: ${Math.round(annualLostRevenue).toLocaleString()}
                  </p>
                </div>
              </details>

              <details className="group">
                <summary className="cursor-pointer font-semibold text-slate-900 hover:text-teal-600 transition-colors list-none flex items-center justify-between">
                  <span>Website Opportunity</span>
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="mt-3 pl-4 space-y-1 text-sm text-slate-600">
                  <p>Current conversions/month: {Math.round(currentConversionsPerMonth)}</p>
                  <p>With optimization: {Math.round(optimizedConversionsPerMonth)}</p>
                  <p>Additional customers/month: {Math.round(additionalCustomersPerMonth)}</p>
                  <p className="font-bold text-emerald-600 text-base pt-2">
                    Annual Website Opportunity: ${Math.round(annualWebsiteOpportunity).toLocaleString()}
                  </p>
                </div>
              </details>

              <details className="group">
                <summary className="cursor-pointer font-semibold text-slate-900 hover:text-teal-600 transition-colors list-none flex items-center justify-between">
                  <span>Time Saved Value</span>
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="mt-3 pl-4 space-y-1 text-sm text-slate-600">
                  <p>Weekly hours saved: {weeklySavedHours.toFixed(1)}</p>
                  <p>Monthly value: ${Math.round(monthlySavedValue).toLocaleString()}</p>
                  <p className="font-bold text-emerald-600 text-base pt-2">
                    Annual Time Saved Value: ${Math.round(annualTimeSavedValue).toLocaleString()}
                  </p>
                </div>
              </details>
            </div>

            {/* Investment Analysis */}
            <div className="pt-6 border-t border-slate-200 space-y-3">
              <h4 className="font-bold text-slate-900">Investment Analysis:</h4>
              <div className="text-sm text-slate-600 space-y-1">
                <p>Website + AI Chat: ${websiteInvestment.toLocaleString()}</p>
                <p>AI Receptionist: ${aiReceptionistInvestment.toLocaleString()}</p>
                <p>Optional Custom Build: ${customBuildInvestment.toLocaleString()}</p>
                <p className="font-bold text-slate-900 pt-2">
                  Total Investment: ${totalInvestment.toLocaleString()}
                </p>
              </div>
              <div className="pt-4 space-y-2">
                <p className="text-2xl font-bold text-teal">
                  NET ROI: ${Math.round(netROI).toLocaleString()}
                </p>
                <p className="text-lg font-semibold text-emerald-600">ROI: {displayROI}%</p>
                <p className="text-slate-600">
                  <span className="font-semibold">Break Even:</span> {displayBreakEven}
                </p>
              </div>
            </div>

            {/* Chart */}
            <div className="pt-6">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#475569" />
                  <YAxis stroke="#475569" />
                  <Tooltip
                    formatter={(value: number) => `$${value.toLocaleString()}`}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0' }}
                  />
                  <Bar dataKey="value" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-6">
              <a
                href="/contact"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-teal-600 text-white rounded-lg font-bold hover:bg-teal-700 transition-all shadow-md hover:shadow-lg"
                aria-label="Book Call to Unlock This ROI"
              >
                <Calendar className="w-5 h-5" aria-hidden="true" />
                <span>Book Call to Unlock This ROI</span>
              </a>
              <button
                onClick={() => {
                  // Get calculation values from state - use display values for credibility
                  const annualOpportunity = displayOpportunity;
                  const roiPercent = displayROI;
                  const netRoi = Math.round(netROI);
                  const breakEven = displayBreakEven;
                  const investment = totalInvestment;

                  // Validate that calculation is complete
                  if (!totalOpportunity || totalOpportunity === 0) {
                    alert('Please complete the ROI calculation first');
                    return;
                  }

                  // Format email content
                  const subject = encodeURIComponent('My CoreReceptionAI ROI Analysis');
                  const body = encodeURIComponent(`Hi Jason,

Here's my ROI analysis from CoreReceptionAI:

RESULTS:
Annual Opportunity: ${annualOpportunity}
ROI: ${roiPercent}%
Net ROI: $${netRoi.toLocaleString()}
Break Even: ${breakEven}
Total Investment: $${investment.toLocaleString()}

I'd like to discuss how AI automation could work for my business.

Generated from: https://corereceptionai.com
  `.trim());

                  // Open email client
                  window.location.href = `mailto:jasonriello@corereceptionai.com?subject=${subject}&body=${body}`;
                }}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 border-2 border-teal-600 text-teal-600 rounded-lg font-bold hover:bg-teal-600 hover:text-white transition-all"
                aria-label="Email Me This Report"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
                <span>Email Me This Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Credibility Disclaimer */}
        <div className="mt-8 text-center max-w-3xl mx-auto">
          <p className="text-sm text-slate-600">
            Calculations based on industry averages for service businesses. Your actual results will vary based on current processes, market conditions, and implementation quality.
          </p>
        </div>
      </div>
    </section>
  );
}
