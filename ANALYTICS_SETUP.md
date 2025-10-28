# Analytics & A/B Testing Setup Guide

## Overview

This project includes a complete analytics and A/B testing system with:

1. **Google Analytics 4 (GA4)** - Long-term analytics and funnel tracking
2. **Self-Hosted Analytics** - Real-time analytics stored in localStorage
3. **A/B Testing Framework** - Statistical significance testing with z-test
4. **Analytics Dashboard** - View metrics at `/analytics`
5. **A/B Test Dashboard** - View test results at `/ab-tests`

---

## Quick Start

### 1. Get Google Analytics 4 Measurement ID (Optional)

1. Go to https://analytics.google.com
2. Click **Admin** → **Create Property**
3. Name: `CoreReceptionAI`
4. Click **Data Streams** → **Web** → **Add Stream**
5. URL: `corereceptionai.com`
6. Copy your **Measurement ID** (format: `G-XXXXXXXXXX`)

### 2. Add to Local Environment

1. Open `.env.local` file
2. Add your GA4 ID:
   ```
   NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
   ```
3. Save file
4. Restart dev server: `npm run dev`

### 3. Add to Netlify (Production)

1. Go to **Netlify Dashboard** → **Site Settings**
2. Click **Environment Variables** → **Add Variable**
3. Key: `NEXT_PUBLIC_GA4_ID`
4. Value: `G-XXXXXXXXXX` (your Measurement ID)
5. Click **Save**
6. Redeploy site

---

## Access Dashboards

### Analytics Dashboard
- **URL:** https://corereceptionai.com/analytics
- **Password:** `corereceptionai2025` (configurable in `.env.local`)
- **Features:**
  - Total events and unique sessions
  - Conversion rate (Calendly opens / sessions)
  - Conversion funnel visualization
  - Events by type chart
  - Top pages table
  - Recent events log (last 50)
  - Export to CSV/JSON
  - Clear all data

### A/B Test Dashboard
- **URL:** https://corereceptionai.com/ab-tests
- **Password:** `corereceptionai2025` (same as analytics)
- **Features:**
  - Active tests overview
  - Side-by-side variant comparison
  - Statistical significance (95% confidence threshold)
  - Sample size calculator
  - Pause/Resume/Complete/Reset tests
  - Export test results

---

## Tracked Events

The following events are automatically tracked:

| Event | Description | Properties |
|-------|-------------|------------|
| `page_view` | Page loaded | path, title, referrer |
| `calendly_modal_open` | Calendly modal opened | source |
| `roi_calculator_start` | User starts calculator | industry |
| `roi_calculator_complete` | Calculation finished | annual_opportunity, roi_percentage, net_roi |
| `email_report_click` | Email report button clicked | has_calculation |
| `learn_more_click` | Service "Learn More" clicked | service_name, service_id |
| `cta_click` | Call-to-action button clicked | cta_text, cta_location, variant (if A/B test) |

---

## Active A/B Tests

### Hero CTA Text Test
- **Test Name:** `hero_cta_text`
- **Variant A:** "Book Strategy Call"
- **Variant B:** "Get Your Free ROI Analysis"
- **Success Metric:** Click-through rate
- **Location:** Hero section CTA button

To view results, go to `/ab-tests` dashboard.

---

## Adding New A/B Tests

1. **Define Test in `lib/abtest.ts`:**
   ```typescript
   const TEST_REGISTRY: Record<string, ABTest> = {
     my_new_test: {
       name: 'my_new_test',
       description: 'Test button color',
       status: 'active',
       startDate: new Date().toISOString(),
       weights: { A: 0.5, B: 0.5 }, // 50/50 split
     },
   };
   ```

2. **Implement in Component:**
   ```typescript
   import { getVariant, trackImpression, trackConversionAB } from '@/lib/abtest';

   const MyComponent = () => {
     const [variant, setVariant] = useState<'A' | 'B'>('A');

     useEffect(() => {
       const v = getVariant('my_new_test');
       setVariant(v);
       trackImpression('my_new_test', v);
     }, []);

     const handleClick = () => {
       trackConversionAB('my_new_test', variant, 'button_click');
       // ... rest of click logic
     };

     return (
       <button
         onClick={handleClick}
         className={variant === 'A' ? 'bg-blue-500' : 'bg-green-500'}
       >
         Click Me
       </button>
     );
   };
   ```

3. **View Results:**
   - Go to `/ab-tests`
   - Wait for 100+ conversions per variant
   - Check for 95%+ confidence before declaring winner

---

## Statistical Significance

The A/B testing framework uses a **z-test for proportions** to determine statistical significance:

- **Minimum Sample Size:** 30 impressions per variant
- **Confidence Threshold:** 95% (p < 0.05)
- **Formula:** z = (p₂ - p₁) / SE
- **Recommendation:** Wait for 100+ conversions per variant for reliable results

### Interpreting Results

| Confidence | Badge | Action |
|------------|-------|--------|
| ≥ 95% | 🟢 **Winner!** | Implement winning variant |
| 80-94% | 🟡 **Trending** | Continue test, need more data |
| < 80% | ⚪ **Need Data** | Keep running test |

---

## Troubleshooting

### GA4 Not Tracking
- **Check:** Environment variable is set correctly in `.env.local`
- **Check:** GA4 Measurement ID format is `G-XXXXXXXXXX`
- **Check:** Dev server was restarted after adding env variable
- **Wait:** GA4 has a 24-48 hour delay for initial data

### Dashboard Won't Load
- **Check:** Password is correct (`corereceptionai2025` by default)
- **Check:** You're using the correct URL (`/analytics` or `/ab-tests`)
- **Clear:** Browser cache and try again

### No Data Showing
- **Self-Hosted:** Data is stored in localStorage - check browser DevTools → Application → Local Storage
- **GA4:** Wait 24-48 hours for data to appear in GA4 dashboard
- **Events:** Trigger events manually by clicking buttons, using calculator, etc.

### localStorage Full
- **Solution 1:** Go to `/analytics` → Danger Zone → Clear All Data
- **Solution 2:** System auto-cleans after 10,000 events
- **Solution 3:** Export data first, then clear

---

## Storage Management

### Self-Hosted Analytics
- **Storage:** localStorage (5MB limit typical)
- **Max Events:** 10,000 (auto-cleanup)
- **Session Timeout:** 30 minutes of inactivity
- **Export:** CSV or JSON formats available

### A/B Test Data
- **Storage:** localStorage
- **Persistence:** Per test, survives page reloads
- **Reset:** Use dashboard reset function to clear test data

---

## Key Metrics to Monitor

### Conversion Rate
- **Formula:** (Calendly opens / Total sessions) × 100
- **Target:** 3-5% is good for B2B services
- **Improve:** Test different CTAs, improve value proposition

### Calculator Completion Rate
- **Formula:** (Calculator completes / Calculator starts) × 100
- **Target:** 70%+ completion rate
- **Improve:** Simplify inputs, add progress indicators

### Top Events
- **Monitor:** Which actions users take most
- **Optimize:** Make popular actions more prominent
- **Remove:** Low-value interactions that create friction

---

## Privacy & Compliance

### Data Collection
- **GA4:** Anonymizes IP addresses automatically
- **Self-Hosted:** Stored locally in browser only
- **No PII:** Does not collect personally identifiable information
- **Session IDs:** Random, non-traceable identifiers

### GDPR Compliance
- **Consent:** Consider adding cookie consent banner if targeting EU
- **Data Access:** Users can clear their data via browser localStorage
- **Anonymization:** IP addresses anonymized in GA4

---

## Advanced Configuration

### Change Analytics Password
Edit `.env.local`:
```
NEXT_PUBLIC_ANALYTICS_PASSWORD=your_secure_password
```

### Adjust Auto-Refresh Rate
Edit `app/analytics/page.tsx`:
```typescript
// Change from 30 seconds to 60 seconds
const interval = setInterval(() => {
  loadData();
}, 60000); // 60 seconds
```

### Modify Max Events Storage
Edit `lib/selfHostedAnalytics.ts`:
```typescript
const MAX_EVENTS = 20000; // Increase from 10,000
```

---

## Support

For questions or issues:
- **Email:** jasonriello@corereceptionai.com
- **Docs:** This file
- **Code:** Check inline comments in `lib/` files

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     User Browser                         │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐        ┌──────────────┐               │
│  │   GA4 SDK    │        │ localStorage │               │
│  │  (gtag.js)   │        │  (5MB limit) │               │
│  └──────┬───────┘        └──────┬───────┘               │
│         │                       │                        │
│         │                       │                        │
│  ┌──────▼───────────────────────▼────────┐              │
│  │      Analytics & A/B Test System      │              │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  │              │
│  │  │ Track  │  │  A/B   │  │ Store  │  │              │
│  │  │ Events │  │ Tests  │  │ Local  │  │              │
│  │  └────────┘  └────────┘  └────────┘  │              │
│  └────────────────────────────────────────┘              │
│                                                           │
└─────────────────────────────────────────────────────────┘
         │                              │
         │ Real-time                   │ Immediate
         │ Tracking                    │ Access
         ▼                              ▼
┌─────────────────┐        ┌────────────────────────┐
│  Google         │        │  Analytics Dashboard   │
│  Analytics      │        │  /analytics            │
│  Dashboard      │        │  /ab-tests             │
│  (24hr delay)   │        │  (Real-time)           │
└─────────────────┘        └────────────────────────┘
```

---

**Last Updated:** 2025-01-28
**Version:** 1.0.0
