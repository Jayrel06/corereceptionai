'use client';

import { useState, useEffect } from 'react';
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
  hvac: { avgJob: 4500, conversion: 15, multiplier: 1.0 },
  roofing: { avgJob: 8000, conversion: 15, multiplier: 1.0 },
  plumbing: { avgJob: 600, conversion: 15, multiplier: 0.8 },
  legal: { avgJob: 3500, conversion: 12, multiplier: 1.0 },
  contractor: { avgJob: 12000, conversion: 15, multiplier: 1.2 },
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

const DISPLAY_CAPS = {
  maxROI: 800,
  maxAnnualOpportunity: 500000,
  maxMonthlyRevenueLost: 30000
};


