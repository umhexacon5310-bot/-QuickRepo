# 🚀 Quick Start Guide - Automata AI Portfolio

Get your professional portfolio website live in minutes!

## ✅ What You Have

A complete, production-ready portfolio website with:
- ✨ 6 professional pages (Home, About, Services, Portfolio, Contact, Privacy)
- 🎨 Modern, clean design with smooth animations
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔍 SEO-optimized with meta tags
- ♿ Accessible (ARIA labels, semantic HTML)
- 🚫 100% watermark-free
- 📧 Contact form ready for Netlify

## 🎯 Deploy in 3 Steps

### Option A: Netlify (Recommended - 5 minutes)

1. **Sign up at [Netlify](https://netlify.com)** with GitHub
2. **Drag your project folder** into Netlify dashboard
3. **Done!** Your site is live 🎉

### Option B: GitHub Pages (10 minutes)

1. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
2. **Enable Pages**: Settings → Pages → Select `main` branch
3. **Done!** Site live at `username.github.io/repo-name` 🎉

## 📝 Essential Customizations

### 1. Update Email Address
Replace `automatadotai@gmail.com` in:
- All HTML files (footer sections)
- `contact.html` (contact details)
- `privacy.html` (contact section)

### 2. Update Domain URLs
After deployment, update in:
- `robots.txt` - Line 4
- `sitemap.xml` - All `<loc>` tags

### 3. Add Your Own Portfolio Projects

Open `portfolio.html` and duplicate this block for each project:

```html
<article class="portfolio-item" data-category="ai">
    <div class="portfolio-image">
        <div class="portfolio-placeholder ai-placeholder"></div>
    </div>
    <div class="portfolio-content">
        <span class="portfolio-category">AI & Automation</span>
        <h3>Your Project Title</h3>
        <p>Your project description...</p>
        <div class="portfolio-meta">
            <div class="tools-used">
                <strong>Tools:</strong> Your tools
            </div>
            <div class="outcome">
                <strong>Result:</strong> Your outcome
            </div>
        </div>
    </div>
</article>
```

**Categories**: Use `ai`, `web`, `creative`, or `ads` for `data-category`

**Placeholder colors**: Use matching classes:
- `ai-placeholder` (purple gradient)
- `web-placeholder` (blue gradient)
- `design-placeholder` (pink gradient)
- `ads-placeholder` (cyan gradient)

## 🎨 Optional: Change Colors

Edit `css/style.css` (lines 1-20):

```css
:root {
    --primary-color: #0ea5e9;      /* Main blue */
    --accent-color: #06b6d4;       /* Teal accent */
    --accent-vivid: #14b8a6;       /* Vivid accent */
    /* Change these to your preferred colors */
}
```

## 📞 Contact Form Setup

### Netlify (Automatic ✅)
Form works immediately - check dashboard → Forms

### GitHub Pages
Add Formspree:
1. Sign up at [formspree.io](https://formspree.io)
2. Create form, get endpoint
3. Update `contact.html`:
   ```html
   <form action="https://formspree.io/f/YOUR-ID" method="POST">
   ```

## 📊 Add Analytics (Optional)

Google Analytics:
1. Get tracking ID from analytics.google.com
2. Add before `</head>` in all HTML files:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-ID');
</script>
```

## 🔍 Test Your Site

After deployment, test:
- [ ] All pages load
- [ ] Navigation works
- [ ] Mobile responsive
- [ ] Contact form submits
- [ ] Email links work
- [ ] Portfolio filters work

## 🐛 Common Issues

**Site not showing?**
- Wait 5-10 minutes after first deploy
- Check branch is `main` in settings
- Ensure `index.html` is in root

**Form not working?**
- **Netlify**: Check Forms tab in dashboard
- **GitHub Pages**: Add Formspree integration

**Mobile looks wrong?**
- Clear browser cache
- Use incognito mode to test

## 📚 Full Documentation

- Complete deployment guide: `DEPLOYMENT.md`
- Project details: `README.md`

## 🎉 You're Ready!

Your professional portfolio is ready to impress clients and showcase your work.

### Next Steps:
1. Deploy to Netlify or GitHub Pages
2. Update your email address
3. Add your real portfolio projects
4. Share your new website!

---

Need help? Email: automatadotai@gmail.com
