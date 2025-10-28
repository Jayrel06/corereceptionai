// A/B Testing Framework
// Manages test variants, tracks impressions/conversions, calculates statistical significance

export interface ABTest {
  name: string;
  description: string;
  status: 'active' | 'paused' | 'completed';
  startDate: string;
  endDate?: string;
  winner?: 'A' | 'B';
  weights: {
    A: number;
    B: number;
  };
}

export interface ABTestResults {
  testName: string;
  variantA: {
    impressions: number;
    conversions: number;
    conversionRate: number;
  };
  variantB: {
    impressions: number;
    conversions: number;
    conversionRate: number;
  };
  winner?: 'A' | 'B' | 'tie';
  confidence: number;
  significant: boolean;
  needsMoreData: boolean;
}

export interface ABTestSummary extends ABTestResults {
  test: ABTest;
  sampleSizeNeeded: number;
  daysRemaining: number;
}

// Test registry - define all active tests here
const TEST_REGISTRY: Record<string, ABTest> = {
  hero_cta_text: {
    name: 'hero_cta_text',
    description: 'Test CTA button text in Hero section',
    status: 'active',
    startDate: new Date().toISOString(),
    weights: { A: 0.5, B: 0.5 },
  },
};

const ASSIGNMENT_KEY_PREFIX = 'crai_abtest_';
const IMPRESSIONS_KEY = 'crai_abtest_impressions';
const CONVERSIONS_KEY = 'crai_abtest_conversions';
const MIN_SAMPLE_SIZE = 30; // Minimum impressions per variant before calculating significance

/**
 * Get variant assignment for a test
 * Returns 'A' or 'B', persists in localStorage
 */
export function getVariant(testName: string): 'A' | 'B' {
  if (typeof window === 'undefined') return 'A';

  const test = TEST_REGISTRY[testName];
  if (!test || test.status !== 'active') {
    return 'A'; // Default to A if test is not active
  }

  const storageKey = `${ASSIGNMENT_KEY_PREFIX}${testName}`;
  const stored = localStorage.getItem(storageKey);

  if (stored === 'A' || stored === 'B') {
    return stored;
  }

  // Assign new variant based on weights
  const random = Math.random();
  const variant: 'A' | 'B' = random < test.weights.A ? 'A' : 'B';

  localStorage.setItem(storageKey, variant);

  if (process.env.NODE_ENV === 'development') {
    console.log(`[A/B Test] Assigned variant ${variant} for test: ${testName}`);
  }

  return variant;
}

/**
 * Track impression (user saw this variant)
 */
export function trackImpression(testName: string, variant: 'A' | 'B'): void {
  if (typeof window === 'undefined') return;

  try {
    const impressions = getImpressions();
    const key = `${testName}_${variant}`;

    impressions[key] = (impressions[key] || 0) + 1;
    localStorage.setItem(IMPRESSIONS_KEY, JSON.stringify(impressions));

    if (process.env.NODE_ENV === 'development') {
      console.log(`[A/B Test] Impression tracked: ${testName} - ${variant}`);
    }
  } catch (error) {
    console.error('Error tracking impression:', error);
  }
}

/**
 * Track conversion (user completed desired action)
 */
export function trackConversionAB(
  testName: string,
  variant: 'A' | 'B',
  conversionType: string
): void {
  if (typeof window === 'undefined') return;

  try {
    const conversions = getConversions();
    const key = `${testName}_${variant}`;

    if (!conversions[key]) {
      conversions[key] = [];
    }

    conversions[key].push({
      timestamp: new Date().toISOString(),
      type: conversionType,
    });

    localStorage.setItem(CONVERSIONS_KEY, JSON.stringify(conversions));

    if (process.env.NODE_ENV === 'development') {
      console.log(`[A/B Test] Conversion tracked: ${testName} - ${variant} - ${conversionType}`);
    }
  } catch (error) {
    console.error('Error tracking conversion:', error);
  }
}

/**
 * Get all impressions from localStorage
 */
function getImpressions(): Record<string, number> {
  if (typeof window === 'undefined') return {};

  try {
    const stored = localStorage.getItem(IMPRESSIONS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error reading impressions:', error);
    return {};
  }
}

/**
 * Get all conversions from localStorage
 */
function getConversions(): Record<
  string,
  Array<{ timestamp: string; type: string }>
> {
  if (typeof window === 'undefined') return {};

  try {
    const stored = localStorage.getItem(CONVERSIONS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error reading conversions:', error);
    return {};
  }
}

/**
 * Calculate statistical significance using z-test for proportions
 */
export function calculateStatisticalSignificance(
  controlConversions: number,
  controlTotal: number,
  variantConversions: number,
  variantTotal: number
): { significant: boolean; confidence: number; zScore: number } {
  // Need minimum sample size
  if (controlTotal < MIN_SAMPLE_SIZE || variantTotal < MIN_SAMPLE_SIZE) {
    return { significant: false, confidence: 0, zScore: 0 };
  }

  const p1 = controlConversions / controlTotal;
  const p2 = variantConversions / variantTotal;

  // Pooled proportion
  const pooled = (controlConversions + variantConversions) / (controlTotal + variantTotal);

  // Standard error
  const se = Math.sqrt(pooled * (1 - pooled) * (1 / controlTotal + 1 / variantTotal));

  // Avoid division by zero
  if (se === 0) {
    return { significant: false, confidence: 0, zScore: 0 };
  }

  // Z-score
  const zScore = (p2 - p1) / se;

  // Convert z-score to confidence level (using normal distribution approximation)
  const confidence = zScoreToConfidence(Math.abs(zScore));

  // Significant if confidence >= 95%
  const significant = confidence >= 95;

  return { significant, confidence, zScore };
}

/**
 * Convert z-score to confidence percentage
 * Uses normal distribution approximation
 */
function zScoreToConfidence(z: number): number {
  // Approximation of cumulative distribution function
  // For z-score to two-tailed p-value to confidence
  const lookupTable: Record<string, number> = {
    '0.0': 0,
    '0.5': 38.3,
    '1.0': 68.3,
    '1.5': 86.6,
    '1.645': 90,
    '1.96': 95,
    '2.0': 95.4,
    '2.5': 98.8,
    '2.58': 99,
    '3.0': 99.7,
  };

  // Find closest match
  const zStr = z.toFixed(1);
  if (lookupTable[zStr]) {
    return lookupTable[zStr];
  }

  // Linear interpolation
  if (z >= 3.0) return 99.9;
  if (z >= 2.58) return 99;
  if (z >= 2.5) return 98.8;
  if (z >= 2.0) return 95.4;
  if (z >= 1.96) return 95;
  if (z >= 1.645) return 90;
  if (z >= 1.5) return 86.6;
  if (z >= 1.0) return 68.3;
  if (z >= 0.5) return 38.3;
  return z * 76.6; // Rough approximation for low z-scores
}

/**
 * Get test results with statistical analysis
 */
export function getTestResults(testName: string): ABTestResults {
  const impressions = getImpressions();
  const conversions = getConversions();

  const impressionsA = impressions[`${testName}_A`] || 0;
  const impressionsB = impressions[`${testName}_B`] || 0;

  const conversionsA = (conversions[`${testName}_A`] || []).length;
  const conversionsB = (conversions[`${testName}_B`] || []).length;

  const conversionRateA = impressionsA > 0 ? (conversionsA / impressionsA) * 100 : 0;
  const conversionRateB = impressionsB > 0 ? (conversionsB / impressionsB) * 100 : 0;

  const stats = calculateStatisticalSignificance(
    conversionsA,
    impressionsA,
    conversionsB,
    impressionsB
  );

  let winner: 'A' | 'B' | 'tie' | undefined;
  if (stats.significant) {
    winner = conversionRateB > conversionRateA ? 'B' : 'A';
  }

  const needsMoreData = impressionsA < MIN_SAMPLE_SIZE || impressionsB < MIN_SAMPLE_SIZE;

  return {
    testName,
    variantA: {
      impressions: impressionsA,
      conversions: conversionsA,
      conversionRate: conversionRateA,
    },
    variantB: {
      impressions: impressionsB,
      conversions: conversionsB,
      conversionRate: conversionRateB,
    },
    winner,
    confidence: stats.confidence,
    significant: stats.significant,
    needsMoreData,
  };
}

/**
 * Get all active tests
 */
export function getAllActiveTests(): ABTest[] {
  return Object.values(TEST_REGISTRY).filter(test => test.status === 'active');
}

/**
 * Get test summary including sample size calculations
 */
export function getTestSummary(testName: string): ABTestSummary | null {
  const test = TEST_REGISTRY[testName];
  if (!test) return null;

  const results = getTestResults(testName);

  // Estimate sample size needed for 95% confidence
  // Rule of thumb: need ~385 conversions per variant for 95% confidence with 5% margin
  const totalConversions = results.variantA.conversions + results.variantB.conversions;
  const targetConversions = 100; // Reasonable target for most tests
  const sampleSizeNeeded = Math.max(0, targetConversions - totalConversions);

  // Estimate days remaining based on current rate
  const totalImpressions = results.variantA.impressions + results.variantB.impressions;
  const avgConversionRate =
    totalImpressions > 0 ? (totalConversions / totalImpressions) * 100 : 0;
  const startDate = new Date(test.startDate);
  const daysSoFar = Math.max(1, (Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const conversionsPerDay = totalConversions / daysSoFar;
  const daysRemaining =
    conversionsPerDay > 0 ? Math.ceil(sampleSizeNeeded / conversionsPerDay) : 999;

  return {
    ...results,
    test,
    sampleSizeNeeded,
    daysRemaining,
  };
}

/**
 * Pause a test (stop new assignments)
 */
export function pauseTest(testName: string): void {
  const test = TEST_REGISTRY[testName];
  if (test) {
    test.status = 'paused';
    console.log(`[A/B Test] Paused test: ${testName}`);
  }
}

/**
 * Complete a test and record winner
 */
export function completeTest(testName: string, winner: 'A' | 'B'): void {
  const test = TEST_REGISTRY[testName];
  if (test) {
    test.status = 'completed';
    test.winner = winner;
    test.endDate = new Date().toISOString();
    console.log(`[A/B Test] Completed test: ${testName}, Winner: ${winner}`);
  }
}

/**
 * Reset a test (clear all data)
 */
export function resetTest(testName: string): void {
  if (typeof window === 'undefined') return;

  try {
    // Clear variant assignments
    const assignmentKey = `${ASSIGNMENT_KEY_PREFIX}${testName}`;
    localStorage.removeItem(assignmentKey);

    // Clear impressions
    const impressions = getImpressions();
    delete impressions[`${testName}_A`];
    delete impressions[`${testName}_B`];
    localStorage.setItem(IMPRESSIONS_KEY, JSON.stringify(impressions));

    // Clear conversions
    const conversions = getConversions();
    delete conversions[`${testName}_A`];
    delete conversions[`${testName}_B`];
    localStorage.setItem(CONVERSIONS_KEY, JSON.stringify(conversions));

    // Reset test status
    const test = TEST_REGISTRY[testName];
    if (test) {
      test.status = 'active';
      test.startDate = new Date().toISOString();
      delete test.endDate;
      delete test.winner;
    }

    console.log(`[A/B Test] Reset test: ${testName}`);
  } catch (error) {
    console.error('Error resetting test:', error);
  }
}

/**
 * Export test results as CSV
 */
export function exportTestResultsCSV(testName: string): string {
  const summary = getTestSummary(testName);
  if (!summary) return 'Test not found';

  const csv = [
    'Metric,Variant A,Variant B',
    `Impressions,${summary.variantA.impressions},${summary.variantB.impressions}`,
    `Conversions,${summary.variantA.conversions},${summary.variantB.conversions}`,
    `Conversion Rate,${summary.variantA.conversionRate.toFixed(2)}%,${summary.variantB.conversionRate.toFixed(2)}%`,
    `Winner,${summary.winner === 'A' ? 'YES' : 'NO'},${summary.winner === 'B' ? 'YES' : 'NO'}`,
    `Confidence,${summary.confidence.toFixed(1)}%,${summary.confidence.toFixed(1)}%`,
    `Significant,${summary.significant ? 'YES' : 'NO'},${summary.significant ? 'YES' : 'NO'}`,
  ].join('\n');

  return csv;
}
