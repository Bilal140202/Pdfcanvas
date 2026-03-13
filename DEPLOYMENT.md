# NoteCanvas - Deployment Guide

## 🚀 Quick Deploy (Recommended)

### Option 1: Cloudflare Pages (FREE, FAST, GLOBAL CDN)

1. **Build the production app:**
```bash
cd notecanvas
pnpm build
```

2. **Deploy using the deploy tool:**
```bash
# From the project root
deploy notecanvas notecanvas/out
```

3. **Done!** Your app is live at a Cloudflare Pages URL

### Option 2: Vercel (Optimized for Next.js)

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
cd notecanvas
vercel
```

3. **Follow prompts** - Vercel auto-detects Next.js config

### Option 3: Netlify

1. **Build:**
```bash
pnpm build
```

2. **Deploy:**
```bash
npx netlify-cli deploy --prod --dir=.next
```

### Option 4: Custom Server

1. **Build:**
```bash
pnpm build
```

2. **Start production server:**
```bash
pnpm start
```

3. **Configure nginx/Apache** to proxy to localhost:3000

---

## 🔧 Environment Configuration

### Required Environment Variables
**NONE!** The app works entirely client-side with zero backend dependencies.

### Optional Environment Variables
```bash
# Analytics (if you add them)
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id

# Custom domain
NEXT_PUBLIC_APP_URL=https://notecanvas.app
```

---

## 📊 Performance Optimization

### Production Build Checklist
- [x] Next.js optimizations enabled
- [x] Image optimization configured
- [x] CSS minification
- [x] JavaScript minification
- [x] Service worker for PWA
- [ ] CDN for static assets
- [ ] Brotli/Gzip compression
- [ ] HTTP/2 or HTTP/3 enabled

### Recommended Cloudflare Settings
```
- Always Online: Enabled
- Auto Minify: HTML, CSS, JS
- Brotli: Enabled
- HTTP/2: Enabled
- HTTP/3 (with QUIC): Enabled
- Early Hints: Enabled
- Rocket Loader: Disabled (conflicts with React)
```

---

## 🌍 Custom Domain Setup

### Using Cloudflare Pages
1. Go to your project → Custom Domains
2. Add your domain (e.g., notecanvas.app)
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

### Using Vercel
1. Project → Settings → Domains
2. Add your domain
3. Configure DNS (A record or CNAME)
4. SSL auto-provisioned

---

## 📱 PWA Configuration

### Ensure These Files Exist
- [x] `/public/manifest.json` - App manifest
- [ ] `/public/icon-192.png` - Icon (192x192)
- [ ] `/public/icon-512.png` - Icon (512x512)
- [ ] `/public/sw.js` - Service worker (if using)

### Test PWA Readiness
```bash
# Install Lighthouse
npm i -g lighthouse

# Run audit
lighthouse https://your-app-url --view
```

**Target Scores:**
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+
- PWA: 100

---

## 🔒 Security Headers

### Recommended Headers (Add to hosting platform)
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-eval'; style-src 'self' 'unsafe-inline';
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### Cloudflare Pages (_headers file)
```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-eval'; style-src 'self' 'unsafe-inline';
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
```

---

## 🚦 Health Checks & Monitoring

### Setup Uptime Monitoring (FREE Options)
1. **UptimeRobot** - https://uptimerobot.com
   - Check every 5 minutes
   - Email alerts on downtime

2. **Pingdom** - https://pingdom.com
   - More detailed performance metrics

3. **Cloudflare Analytics** (built-in)
   - Privacy-friendly analytics
   - No user tracking

### What to Monitor
- [ ] Homepage load time (<3s)
- [ ] Drawing latency (<10ms)
- [ ] PWA installation success rate
- [ ] Error rates
- [ ] Browser compatibility

---

## 📈 Analytics (Privacy-First)

### Option 1: Cloudflare Web Analytics (RECOMMENDED)
**Pros:**
- ✅ Privacy-friendly (no cookies)
- ✅ Free
- ✅ GDPR compliant
- ✅ Real-time data

**Setup:**
```html
<!-- Add to layout.tsx -->
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' 
        data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>
```

### Option 2: Plausible (Privacy-First)
**Pros:**
- ✅ Open source
- ✅ No cookies
- ✅ GDPR compliant
- ❌ Paid ($9/month)

### Option 3: No Analytics (MOST PRIVATE)
**Pros:**
- ✅ Zero tracking
- ✅ Perfect privacy
- ❌ No usage insights

**Our Recommendation:** Start with Cloudflare Analytics for basic metrics, remove later if not needed.

---

## 🔄 CI/CD Pipeline

### GitHub Actions (Recommended)
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build
        run: pnpm build
        
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: notecanvas
          directory: .next
```

---

## 🐛 Debugging Production Issues

### Common Issues & Solutions

#### Issue: "App won't load"
**Check:**
1. Build completed successfully?
2. All static assets accessible?
3. Console errors in browser?
4. Service worker conflicts?

**Solution:**
```bash
# Clear service worker cache
# In browser console:
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(r => r.unregister())
})
```

#### Issue: "Drawing is laggy"
**Check:**
1. Canvas size too large?
2. Too many strokes in memory?
3. Browser hardware acceleration disabled?

**Solution:**
- Implement stroke thinning for old strokes
- Use offscreen canvas
- Optimize render loop

#### Issue: "PWA won't install"
**Check:**
1. manifest.json accessible?
2. HTTPS enabled?
3. Service worker registered?
4. Icons correct size?

**Solution:**
```bash
# Test PWA in Chrome DevTools
# Application → Manifest → View manifest
# Application → Service Workers → Check status
```

---

## 📦 Backup & Recovery

### Data Export
**User data is stored locally in IndexedDB**

Provide users with export function:
```typescript
async function exportAllData() {
  const db = await openDB('notecanvas');
  const notes = await db.getAll('notes');
  const json = JSON.stringify(notes, null, 2);
  
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `notecanvas-backup-${Date.now()}.json`;
  a.click();
}
```

### Regular Backups
Recommend users to:
1. Export notes weekly
2. Use P2P sync (when implemented)
3. Enable cloud sync (optional)

---

## 🎯 Post-Deployment Checklist

### Immediately After Deploy
- [ ] Test on desktop (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile (iOS Safari, Android Chrome)
- [ ] Test on tablet (iPad, Android tablet)
- [ ] Verify PWA installation works
- [ ] Check all pen types render correctly
- [ ] Test dark mode
- [ ] Verify offline mode works
- [ ] Check console for errors
- [ ] Test on slow 3G connection
- [ ] Verify no tracking/analytics leaks

### Week 1
- [ ] Monitor error rates
- [ ] Check performance metrics
- [ ] Gather user feedback
- [ ] Fix critical bugs
- [ ] Update documentation
- [ ] Announce launch

### Month 1
- [ ] Review analytics (if any)
- [ ] User retention metrics
- [ ] Feature usage data
- [ ] Performance benchmarks
- [ ] Security audit
- [ ] Community feedback

---

## 🌟 Going Viral Checklist

### Submit To:
- [ ] Product Hunt
- [ ] Hacker News
- [ ] Reddit (r/productivity, r/apps, r/webdev)
- [ ] Designer News
- [ ] Indie Hackers
- [ ] GitHub Trending (tag repo well)

### Content Marketing:
- [ ] "Building NoteCanvas" blog post
- [ ] Demo video on YouTube
- [ ] Feature showcase on TikTok/Reels
- [ ] "How I built a free GoodNotes alternative"
- [ ] Technical deep-dive blog

### Outreach:
- [ ] Tech journalists (TechCrunch, The Verge)
- [ ] Education YouTubers
- [ ] Productivity bloggers
- [ ] Student communities
- [ ] Design communities

---

## 📞 Support & Maintenance

### Set Up:
- [ ] GitHub Issues for bug reports
- [ ] Discord for community support
- [ ] Email for serious issues
- [ ] FAQ page on website
- [ ] Status page (status.notecanvas.app)

### Response Time Targets:
- Critical bugs: <24 hours
- Feature requests: <1 week review
- Community questions: <48 hours
- General inquiries: <1 week

---

## 🎉 You're Ready to Launch!

**Deployment is just the beginning. The real work is:**
1. Listening to users
2. Fixing bugs quickly
3. Adding requested features
4. Building community
5. Staying true to mission (free, private, open)

**Good luck! 🚀**

---

*Remember: The app being free means users are giving you the most valuable thing - their trust. Don't break it.*