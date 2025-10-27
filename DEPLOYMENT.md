# CoreReceptionAI Deployment Guide

## ✅ Current Status
- ✅ Configuration files created (netlify.toml, .gitignore, .nvmrc)
- ✅ Git repository initialized and committed
- ✅ Production build tested successfully
- ✅ Ready to deploy!

---

## 🚀 Deployment Options

### Option 1: Web Interface (Recommended - Easiest)

This is the fastest and easiest way to deploy without installing any CLIs.

#### Step 1: Push to GitHub

1. **Create a GitHub account** if you don't have one: https://github.com/signup

2. **Create a new repository**:
   - Go to: https://github.com/new
   - Repository name: `corereceptionai`
   - Make it **Private**
   - **Do NOT** initialize with README, .gitignore, or license
   - Click "Create repository"

3. **Push your code**:
   ```bash
   cd /c/Users/JRiel/Desktop/corereceptionai
   git remote add origin https://github.com/YOUR_USERNAME/corereceptionai.git
   git branch -M main
   git push -u origin main
   ```

   Replace `YOUR_USERNAME` with your actual GitHub username.

#### Step 2: Deploy on Netlify

1. **Create a Netlify account**: https://app.netlify.com/signup
   - Sign up with your GitHub account (easier integration)

2. **Import your project**:
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your GitHub
   - Select the `corereceptionai` repository

3. **Configure build settings** (should auto-detect from netlify.toml):
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Node version**: 20 (set in .nvmrc)

4. **Deploy**:
   - Click "Deploy site"
   - Wait 2-3 minutes for the build to complete

5. **Your site is live!** 🎉
   - URL will be: `https://[random-name].netlify.app`
   - You can customize the domain name in Netlify settings

---

### Option 2: Using CLIs (Advanced)

If you prefer command-line tools:

#### Install GitHub CLI
```bash
# Windows (via Chocolatey)
choco install gh

# Or download from: https://cli.github.com/
```

#### Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### Deploy with CLIs
```bash
# Login to GitHub
gh auth login

# Create repo and push
gh repo create corereceptionai --private --source=. --push

# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod
```

---

## 📋 Post-Deployment Checklist

After your site is live:

### 1. Configure Custom Domain (Optional)
- In Netlify dashboard: Site settings → Domain management
- Add your custom domain (e.g., corereceptionai.com)
- Follow DNS configuration instructions

### 2. Add Calendly Integration
- Get your Calendly embed code
- Update components/Hero.tsx with the actual Calendly embed
- Update components/CalendlyModal.tsx if needed

### 3. Set Up Analytics
**Option A: Netlify Analytics** (Paid)
- Site settings → Analytics → Enable analytics

**Option B: Google Analytics** (Free)
- Create GA4 property: https://analytics.google.com
- Add tracking code to app/layout.tsx

### 4. Configure Environment Variables (if needed)
If you add any API keys or secrets:
- Site settings → Environment variables
- Add variables (never commit these to Git!)

### 5. Test Everything
- [ ] All sections display correctly
- [ ] Navigation links work
- [ ] ROI calculator functions
- [ ] Contact forms submit properly
- [ ] Mobile responsive design
- [ ] Page load speed is acceptable

### 6. Enable HTTPS
- Netlify automatically provisions SSL certificates
- Force HTTPS redirect: Site settings → Domain management → HTTPS

---

## 🔧 Continuous Deployment

Once connected to GitHub, Netlify automatically deploys when you push changes:

```bash
# Make changes to your code
git add .
git commit -m "Update hero section"
git push

# Netlify automatically builds and deploys!
```

---

## 🐛 Troubleshooting

### Build Fails on Netlify

**Check build logs** for errors. Common issues:

1. **Missing dependencies**:
   ```bash
   # Ensure package-lock.json is committed
   git add package-lock.json
   git commit -m "Add package-lock.json"
   git push
   ```

2. **Node version mismatch**:
   - Verify .nvmrc contains `20`
   - Check netlify.toml has `NODE_VERSION = "20"`

3. **TypeScript errors**:
   ```bash
   # Fix locally first
   npm run build
   # Fix any errors, then commit and push
   ```

### Site Not Loading After Deploy

1. **Check publish directory**: Should be `.next` (set in netlify.toml)
2. **Check redirects**: netlify.toml should have redirect rules
3. **View deploy logs**: Netlify dashboard → Deploys → [latest deploy]

### Styling Issues on Production

1. **Clear Netlify cache**: Site settings → Build & deploy → Clear cache
2. **Trigger redeploy**: Deploys → Trigger deploy → Clear cache and deploy

---

## 📊 Your Deployment URLs

After deployment, you'll have:

**Netlify URL**: `https://[site-name].netlify.app`
**Custom Domain** (if configured): `https://corereceptionai.com`

---

## 💡 Next Steps

1. **Share your site** with potential clients
2. **Monitor analytics** to see visitor behavior
3. **Iterate and improve** based on feedback
4. **Add testimonials** when you get your first clients
5. **Optimize SEO** (meta tags, descriptions)

---

## 🆘 Need Help?

- **Netlify Docs**: https://docs.netlify.com
- **Next.js Docs**: https://nextjs.org/docs
- **GitHub Support**: https://support.github.com

---

**Generated by Claude Code** 🤖
https://claude.com/claude-code
