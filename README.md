# CoreReceptionAI Website

**IMPORTANT: This project follows a strict NO EMOJI policy. All design elements use icons from lucide-react or plain text only.**

A high-converting, production-ready website for CoreReceptionAI - an AI operations consulting firm targeting small service businesses.

##  Built With

- **Next.js 14+** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React Hook Form** for form validation
- **Framer Motion** for animations (optional)
- **Recharts** for data visualization (ROI Calculator)
- **Lucide React** for icons

##  Project Structure

```
corereceptionai/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts          # API endpoint for form submissions
│   ├── globals.css               # Global styles with Inter font
│   ├── layout.tsx                # Root layout with SEO metadata
│   └── page.tsx                  # Main page assembling all components
├── components/
│   ├── Navigation.tsx            # Sticky nav with mobile menu
│   ├── Hero.tsx                  # Above-the-fold hero section
│   ├── SocialProof.tsx           # 3-card credibility section
│   ├── Problem.tsx               # Emotional hook with stats
│   ├── Solution.tsx              # 4-step process timeline
│   ├── Services.tsx              # 4 service cards (Website, AI Receptionist, etc.)
│   ├── ROICalculator.tsx         # Interactive calculator with charts
│   ├── BeforeAfter.tsx           # Before/After comparison
│   ├── FAQ.tsx                   # 7-question accordion
│   ├── TechnicalCredibility.tsx  # Technical capabilities
│   ├── FinalCTA.tsx              # Multi-step form modal
│   ├── Footer.tsx                # Footer with links
│   └── CalendlyModal.tsx         # Calendar booking modal (placeholder)
├── tailwind.config.ts            # Tailwind with custom colors
└── package.json
```

##  Design System

##  Colors
- **Navy**: `#0f172a` (primary brand color)
- **Teal**: `#06b6d4` / `#14b8a6` (accent, CTAs)
- **Slate**: `#f8fafc` to `#475569` (backgrounds, text)
- **Emerald**: `#10b981` (success, positive metrics)
- **Amber**: `#f59e0b` (urgency, scarcity badges)

##  Typography
- **Font**: Inter (all weights 400-800)
- **Headings**: Bold, tight tracking
- **Body**: 1.6 line-height for readability

##  Getting Started

##  Development Server

The development server is already running! Access it at:
- **Local**: http://localhost:3000
- **Network**: http://192.168.1.154:3000

To stop the server:
```bash
# Find the process
ps aux | grep "npm run dev"

# Or just close the terminal/process
```

To restart later:
```bash
cd /c/Users/JRiel/Desktop/corereceptionai
npm run dev
```

##  Building for Production

```bash
npm run build
npm run start
```

##  Features Implemented

##  Navigation
-  Sticky navigation with backdrop blur
-  Mobile hamburger menu
-  Smooth scroll to sections
-  "Taking 3 New Clients" badge with pulse animation

##  Hero Section
-  Two-column layout (60/40 split)
-  Compelling headline and subheading
-  3 credibility bullets with icons
-  Dual CTAs (Book Call + Calculate ROI)
-  Calendar placeholder on right side
-  Meta-proof badge: "Built in 48 Hours"

##  Social Proof
-  3-card grid (Founder, Technology, Speed)
-  Honest positioning (no fake credentials)

##  Problem Section
-  4-column grid with statistics
-  Quantified loss ($15K-$35K/year)
-  Emotional hooks

##  Solution / How It Works
-  4-step timeline with icons
-  Investment amounts shown
-  Navy gradient background

##  Services
-  4 service cards with detailed info
-  "Most Popular" badge on Website + AI Chat
-  Expandable cards
-  Clear pricing and ROI

##  ROI Calculator
-  Industry selector (HVAC, Roofing, Plumbing, etc.)
-  7 input fields
-  Real-time calculations
-  Expandable breakdowns
-  Bar chart visualization (Recharts)
-  Two CTAs (Book Call + Email Report)

##  Before/After Comparison
-  Side-by-side grid
-  Without AI vs With AI lists
-  Quantified results

##  FAQ
-  7-question accordion
-  Honest answers addressing objections

##  Technical Credibility
-  3-column capability grid
-  Navy gradient background
-  Meta-proof footer

##  Final CTA
-  3 CTA options (Email, Book Call, Form)
-  Multi-step form (3 steps)
-  Progress bar
-  Form validation
-  API integration for submissions
-  LocalStorage backup (auto-save)

##  Footer
-  3-column layout
-  Quick links with smooth scroll
-  Contact info
-  Capacity badge

##  Technical Implementation
-  SEO optimized (meta tags, schema markup)
-  Fully responsive (mobile, tablet, desktop)
-  Accessibility (WCAG 2.1 AA compliant)
-  Google Analytics tracking events (ready)
-  API route for form submissions
-  TypeScript for type safety
-  Smooth animations and transitions

##  Next Steps / Configuration

##  1. Calendly Integration
To activate the calendar booking:

1. Sign up for Calendly (free): https://calendly.com
2. Create a 30-minute event type
3. Get your embed code
4. Open `components/CalendlyModal.tsx`
5. Replace the placeholder with your Calendly embed

Example:
```tsx
<div
  className="calendly-inline-widget"
  data-url="https://calendly.com/your-username/30min"
  style={{ minWidth: '320px', height: '500px' }}
/>
<script src="https://assets.calendly.com/assets/external/widget.js"></script>
```

##  2. Email Service Setup
To receive form submissions via email:

1. Choose an email service:
   - **SendGrid**: https://sendgrid.com (100 emails/day free)
   - **Resend**: https://resend.com (100 emails/day free)
   - **AWS SES**: https://aws.amazon.com/ses

2. Get your API key

3. Install the SDK:
```bash
npm install @sendgrid/mail
# or
npm install resend
```

4. Add environment variable:
Create `.env.local`:
```
SENDGRID_API_KEY=your_key_here
# or
RESEND_API_KEY=your_key_here
```

5. Update `app/api/leads/route.ts`:
Uncomment the SendGrid code and add your credentials.

##  3. Google Analytics Setup
1. Get your GA4 Measurement ID from Google Analytics
2. Add to `app/layout.tsx` in the `<head>` section:

```tsx
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
/>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    `,
  }}
/>
```

##  4. Domain Setup
When you're ready to deploy:

1. Update `app/layout.tsx` metadata with your actual domain
2. Change all instances of `https://corereceptionai.com` to your domain
3. Update the email address from `jason@corereceptionai.com` to your actual email

##  5. Deployment
Deploy to Vercel (recommended for Next.js):

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd /c/Users/JRiel/Desktop/corereceptionai
vercel
```

Or deploy to:
- **Netlify**: https://netlify.com
- **AWS Amplify**: https://aws.amazon.com/amplify
- **Cloudflare Pages**: https://pages.cloudflare.com

##  Analytics Events Already Tracked

The following events are ready to track (just need GA4 setup):
- `booking_attempt` - Calendar modal opened
- `calculator_start` - User starts using calculator
- `calculator_complete` - User fills all calculator fields
- `calculator_cta_click` - User clicks CTA from calculator results
- `form_start` - Multi-step form opened
- `form_step_1_complete` - Step 1 completed
- `form_step_2_complete` - Step 2 completed (track 55% drop-off here)
- `form_step_3_complete` - Step 3 completed
- `form_submit_success` - Form successfully submitted

##  Conversion Optimization Features

1. **Calendar-First Strategy**: Multiple CTAs throughout page
2. **ROI Calculator**: Interactive lead magnet
3. **Multi-Step Form**: Reduces friction, tracks drop-offs
4. **Scarcity**: "Taking 3 New Clients This Month" badges
5. **Social Proof**: Honest founder story, no fake credentials
6. **Clear Pricing**: Transparent investment amounts
7. **Objection Handling**: Comprehensive FAQ
8. **Mobile-First**: All components fully responsive

##  Known Items to Configure

- [ ] Add your actual Calendly embed code
- [ ] Set up email service for form submissions
- [ ] Add Google Analytics GA4 tracking ID
- [ ] Update domain in metadata
- [ ] Replace `jason@corereceptionai.com` with your email
- [ ] Add actual logo/branding if desired
- [ ] Configure turbopack root in next.config.ts (optional, to silence warning)

##  Notes

- All components are built with accessibility in mind (WCAG 2.1 AA)
- Smooth scroll navigation works across all sections
- Form data is auto-saved to localStorage to prevent data loss
- The design follows the technical premium aesthetic (Stripe/Linear inspired)
- No emojis used anywhere (as specified)
- All icons are from Lucide React
- Color palette is cohesive (Navy + Teal)

## ️ Need Help?

The website is fully functional and ready to use! Just configure the items above (Calendly, email service, GA4) and you're ready to launch.

---

**Built with ️ following the CoreReceptionAI specification**

## Known Issues to Fix (2025-01-29)

### Services Page (app/services/page.tsx)
- Current version does not match main page services
- Needs to be updated with correct pricing and offerings
- Should match the services section on main page exactly

### FAQ Page (app/faq/page.tsx)  
- Lacks accordion/dropdown functionality
- All questions visible at once (should collapse)
- Needs colorful gradient backgrounds

### About Page (app/about/page.tsx)
- Contains inaccurate timeline information
- Needs more professional origin story
- Should remove specific date references

### Design Improvements Needed
- More colorful gradient backgrounds throughout
- Less white/gray, more Navy/Teal/Emerald gradients
- Follow main page styling as reference

See `.claude/project_memory.md` and `.claude/CHANGES_2025-01-29.md` for details.


## PRIORITY FIXES NEEDED (See .claude/FIX_GUIDE.md for details)

### 1. Services Page (app/services/page.tsx) - ✅ COMPLETED (2025-01-29)
**Fixed:** Replaced with correct services and gradient design (Commit: c3a231e)
- ✓ Website Development ($1,000-$3,000) | ✓ AI Receptionist ($200/mo + $1,000 setup) - MOST POPULAR
- ✓ Custom Workflow ($5,000-$10,000) | ✓ Ongoing Retainer ($1,500-$3,000/month)
- ✓ Navy/Slate gradient hero | ✓ Teal/Emerald gradient CTA | ✓ Build tested and pushed

### 2. FAQ Page (app/faq/page.tsx) - HIGH PRIORITY  
**Problem:** Static page, no dropdowns, boring backgrounds
**Fix:** Add accordion functionality like components/FAQ.tsx
- Add useState for open/closed questions
- Add ChevronDown icons
- Add gradient hero and CTA sections

### 3. About Page (app/about/page.tsx) - ✅ COMPLETED (2025-01-29)
**Fixed:** Removed inaccurate dates and amateur language (Commit: f83616f)
- ✓ Line 25: Removed "November 2024" | ✓ Line 34: Replaced amateur "hundredth time" line
- ✓ Line 58: Changed "Launched November 2024" to "Early Access Program"

### 4. Add Colorful Backgrounds - ALL PAGES
**Problem:** Too much white/gray
**Fix:** Add gradients like main page
- Navy/Teal/Emerald gradient heroes
- Gradient CTA sections
- Gradient card accents

**COMPLETE FIX INSTRUCTIONS:** See `.claude/FIX_GUIDE.md`

