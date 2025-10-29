# CoreReceptionAI Project Memory

## Last Updated: 2025-01-29

## Critical Design Rules

### NO EMOJIS EVER
- **ABSOLUTELY NO EMOJIS** anywhere in the codebase, README, or documentation
- Use text labels, icons from lucide-react, or plain text only
- This is a strict requirement - emojis make the site look unprofessional

## Current Design System (Navy/Gold Premium Palette)

### Colors in Use
- **Primary**: Navy variations (`navy-900`, `navy-800`, etc.)
- **Accent**: Teal/Gold gradients
- **Success**: Green tones
- **Error**: Red tones
- **Warning**: Amber/Orange tones

### Typography
- Font: Inter (weights 400-800)
- Professional, clean, technical aesthetic
- Inspired by Stripe/Linear design language

## Recent Changes (2025-01-29)

### Removed
1. **Comparison Table Section** - Removed "AI Receptionist vs Answering Service vs Full-Time Employee" table from `app/page.tsx` (was at line ~182-284)
2. **All Emojis** - Cleaned from README.md headers and documentation

### Current Structure
- Main page: `app/page.tsx`
- Components in: `components/` directory
- Problem section uses Navy/Gold gradients (already styled nicely)
- Services section uses card layout with gradients

## Component Status

### Problem.tsx
- Location: `components/Problem.tsx`
- Uses gradient cards with icons (Phone, Clock, Calculator, DollarSign)
- Styled with Navy/Gold/gradient system
- NO CHANGES NEEDED - already looks good

### Services.tsx  
- Location: `components/Services.tsx`
- Uses card grid with service offerings
- Has gradient backgrounds and hover effects
- NO DUPLICATE SECTIONS - clean implementation

### page.tsx
- Main landing page
- Comparison table REMOVED (was causing confusion)
- Contains: Hero, Problem, Services, ROI Calculator, FAQ, etc.

## Todo Management
- Use TodoWrite tool to track progress
- Mark tasks completed immediately after finishing
- Keep todo list clean and current

## Git Workflow
- Always check remote status before pushing
- Pull before making changes if working across devices
- Use descriptive commit messages
- Update README.md when making structural changes

## Design Philosophy
- Premium, professional, technical aesthetic
- No fluff or unnecessary decorations
- Clear value propositions
- Mobile-first responsive design
- Fast, clean, conversion-focused

## Key Files
- `app/page.tsx` - Main landing page
- `components/Problem.tsx` - Problem/pain points section
- `components/Services.tsx` - Service offerings
- `README.md` - Project documentation
- `ANALYTICS_SETUP.md` - Analytics configuration
- `DEPLOYMENT.md` - Deployment instructions

## Remember
- NEVER add emojis
- Follow Navy/Gold color system
- Keep code clean and maintainable
- Update this file when making significant changes
