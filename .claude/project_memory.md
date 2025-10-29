# CoreReceptionAI Project Memory

## Last Updated: 2025-01-29

## Critical Design Rules

### NO EMOJIS EVER
- **ABSOLUTELY NO EMOJIS** anywhere in the codebase, README, or documentation  
- Use text labels, icons from lucide-react, or plain text only
- This is a strict requirement - emojis make the site look unprofessional
- User emphasized: "for the love of god" - THIS IS CRITICAL

## Current Design System (Navy/Gold/Teal Premium Palette)

### Colors in Use
- **Primary**: Navy variations (navy-900, navy-800, etc.)
- **Accent**: Teal/Gold/Emerald gradients  
- **Success**: Green/Emerald tones
- **Error**: Red tones
- **Warning**: Amber/Orange tones
- **Backgrounds**: Use gradients, NOT plain white/gray

### Typography
- Font: Inter (weights 400-800)
- Professional, clean, technical aesthetic
- Inspired by Stripe/Linear design language

## Page Structure & Status

### Main Page (app/page.tsx) - GOOD, KEEP AS IS
Services section user LIKES:
- Website Development ($1,000-$3,000 one-time)
- AI Receptionist ($200/month + $1,000 setup) - MOST POPULAR
- Custom Workflow ($5,000-$10,000 one-time setup)
- Ongoing Retainer ($1,500-$3,000/month)
- Has beautiful gradient backgrounds
- Colorful card designs

### Services Page (app/services/page.tsx) - NEEDS UPDATE
User DOES NOT like current version:
- Had different pricing structure
- Different service descriptions
- NEEDS: Match main page services exactly
- NEEDS: Colorful gradients like main page

### FAQ Page (app/faq/page.tsx) - NEEDS DROPDOWNS
Current issues:
- Static white page with all questions visible
- NO dropdowns/accordions
- "garbage" white/gray backgrounds
- NEEDS: Accordion dropdowns like components/FAQ.tsx
- NEEDS: Colorful gradient backgrounds

### About Page (app/about/page.tsx) - NEEDS STORY FIX
Problems to fix:
- Lines mention "November 2024" - NOT TRUE, remove it
- Line says "After explaining it for the hundredth time" - TERRIBLE AND AMATEUR
- NEEDS: Professional, honest origin story
- NEEDS: Remove specific false dates
- NEEDS: Better backgrounds (not white/gray)

## Recent Changes (2025-01-29)

### Session 1: Comparison Table Removal
1. Removed "AI Receptionist vs Answering Service vs Full-Time Employee" comparison table from app/page.tsx
2. Cleaned all emojis from README.md headers
3. Created .claude/project_memory.md  
4. Added NO EMOJI notice to README

### Session 2: Services/FAQ/About Page Issues (IN PROGRESS)
1. Identified user dislikes current services page
2. Identified FAQ page lacks dropdowns
3. Identified About page has amateur/false content
4. Identified backgrounds too white/gray throughout
5. STATUS: Documenting for fixes

## Services Configuration (User Preference)

### GOOD Services (from main page - user likes):
```
1. Website Development
   - Price: $1,000-$3,000 one-time
   - Features: Custom design, mobile-optimized, SEO, 1-2 week delivery
   
2. AI Receptionist (MOST POPULAR)
   - Price: $200/month + $1,000 setup
   - Features: 24/7 answering, appointment booking, routing, 48-hour setup
   
3. Custom Workflow  
   - Price: $5,000-$10,000 one-time
   - Features: Lead qualification, CRM integration, follow-up automation
   
4. Ongoing Retainer
   - Price: $1,500-$3,000/month
   - Features: Monthly improvements, priority support, reporting
```

### BAD Services (separate page - user dislikes):
- Website + AI Assistant ($2,500-5,000)
- AI Receptionist ($200/month)
- Lead Scoring & Routing ($500-1,500)
- Custom Automation (custom quote)
- DO NOT USE THESE

## Design Philosophy
- Premium, professional, technical aesthetic
- NO white/gray backgrounds - use colorful gradients
- Clear value propositions
- Mobile-first responsive design
- Fast, clean, conversion-focused
- Colorful but professional (like main page services section)

## Todo Management
- Use TodoWrite tool to track progress
- Mark tasks completed immediately after finishing
- Keep todo list clean and current

## Git Workflow
- Always check remote status before pushing
- Pull before making changes if working across devices
- Use descriptive commit messages
- Update README.md AND this file when making structural changes

## Key Files
- `app/page.tsx` - Main landing page (GOOD - keep as reference)
- `app/services/page.tsx` - Separate services page (NEEDS UPDATE)
- `app/faq/page.tsx` - FAQ page (NEEDS DROPDOWNS)
- `app/about/page.tsx` - About/origin story (NEEDS FIX)
- `components/FAQ.tsx` - Good accordion component (USE AS REFERENCE)
- `README.md` - Project documentation
- `.claude/project_memory.md` - This file
- `.claude/CHANGES_2025-01-29.md` - Today's change log

## Remember
- NEVER add emojis (user is very serious about this)
- Follow Navy/Gold/Teal gradient color system
- Use colorful backgrounds, NOT white/gray
- Main page services section is the GOOD example to follow
- Keep code clean and maintainable
- Update this file when making significant changes

---

## FIX GUIDE CREATED (2025-01-29)

Created comprehensive `.claude/FIX_GUIDE.md` with:
- Exact line numbers to change
- Before/after text for each fix
- Step-by-step instructions
- Code examples
- Reference to good examples in codebase

### Files That Need Fixing:
1. **app/services/page.tsx** - Replace with main page services
2. **app/faq/page.tsx** - Add accordion dropdowns
3. **app/about/page.tsx** - Remove amateur lines (lines 25, 34, 58)
4. **All pages** - Add colorful gradient backgrounds

### Reference Files (GOOD examples):
- **app/page.tsx** - Main page with correct services (lines 198-350)
- **components/FAQ.tsx** - Working accordion code
- Use these as templates for fixing

User feedback: "all of the backgrounds are white or grayish which is garbage"
Action: Add Navy/Teal/Emerald gradients throughout

