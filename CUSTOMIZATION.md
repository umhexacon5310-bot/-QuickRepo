# 🎨 Customization Guide - Automata AI Portfolio

This guide will help you customize and personalize your portfolio website.

## 🚀 Quick Customizations

### 1. Update Your Email Address

**Files to edit:**
- All HTML files (6 files)

**Where to find it:**
- Footer section: `automatadotai@gmail.com`
- Contact page: Contact details section
- Privacy page: Contact section

**Find and replace:**
```
automatadotai@gmail.com → youremail@example.com
```

**Tip:** Use a text editor with "Find in Files" feature to replace all instances at once.

---

### 2. Change Your Name/Brand

**Files to edit:**
- All HTML files

**Where to find it:**
- Header navigation: `Automata<span class="logo-accent">AI</span>`
- Footer: `Automata AI`

**To change:**
```html
<!-- From: -->
<span class="logo-text">Automata<span class="logo-accent">AI</span></span>

<!-- To: -->
<span class="logo-text">YourName<span class="logo-accent">Pro</span></span>
```

---

### 3. Update Domain URLs

**After deploying, update these files:**

**robots.txt:**
```
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

**sitemap.xml:**
Replace all instances of `https://yourdomain.com` with your actual URL.

---

## 🎨 Design Customizations

### Change Color Scheme

**File:** `css/style.css`  
**Lines:** 1-30

**Current colors:**
```css
:root {
    --primary-color: #0ea5e9;      /* Sky blue */
    --primary-dark: #0284c7;       /* Darker blue */
    --primary-light: #38bdf8;      /* Lighter blue */
    --accent-color: #06b6d4;       /* Teal */
    --accent-vivid: #14b8a6;       /* Vivid teal */
}
```

**Example alternative palettes:**

**Purple Theme:**
```css
:root {
    --primary-color: #8b5cf6;
    --primary-dark: #7c3aed;
    --primary-light: #a78bfa;
    --accent-color: #a855f7;
    --accent-vivid: #c026d3;
}
```

**Green Theme:**
```css
:root {
    --primary-color: #10b981;
    --primary-dark: #059669;
    --primary-light: #34d399;
    --accent-color: #14b8a6;
    --accent-vivid: #06b6d4;
}
```

**Orange Theme:**
```css
:root {
    --primary-color: #f97316;
    --primary-dark: #ea580c;
    --primary-light: #fb923c;
    --accent-color: #f59e0b;
    --accent-vivid: #eab308;
}
```

---

### Change Fonts

**File:** `css/style.css` (Lines 21-22) and all HTML files

**Current fonts:**
- Primary: Inter
- Display: Space Grotesk

**To change:**

1. Visit [Google Fonts](https://fonts.google.com)
2. Select your fonts
3. Update the link in all HTML files:

```html
<!-- Replace this line in all HTML files -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
```

4. Update CSS variables:
```css
--font-primary: 'YourPrimaryFont', sans-serif;
--font-display: 'YourDisplayFont', sans-serif;
```

**Popular combinations:**
- Roboto + Montserrat
- Poppins + Open Sans
- Raleway + Lato
- Work Sans + Merriweather

---

## 📝 Content Customizations

### Add Portfolio Projects

**File:** `portfolio.html`  
**Line:** ~60 (inside portfolio-grid)

**Template to duplicate:**
```html
<article class="portfolio-item" data-category="ai">
    <div class="portfolio-image">
        <div class="portfolio-placeholder ai-placeholder"></div>
    </div>
    <div class="portfolio-content">
        <span class="portfolio-category">AI & Automation</span>
        <h3>Your Project Title</h3>
        <p>Your project description goes here. Explain what the project does and its key features.</p>
        <div class="portfolio-meta">
            <div class="tools-used">
                <strong>Tools:</strong> List your tools, technologies, frameworks
            </div>
            <div class="outcome">
                <strong>Result:</strong> Describe the outcome, metrics, or impact
            </div>
        </div>
    </div>
</article>
```

**Categories:**
- `data-category="ai"` → AI & Automation projects
- `data-category="web"` → Web Development projects
- `data-category="creative"` → Creative & Design projects
- `data-category="ads"` → Advertising projects

**Placeholder styles:**
- `ai-placeholder` → Purple gradient
- `web-placeholder` → Blue gradient
- `design-placeholder` → Pink gradient
- `ads-placeholder` → Cyan gradient

---

### Remove/Edit Services

**File:** `index.html` or `services.html`

**Service Card Template:**
```html
<div class="service-card">
    <div class="service-icon">
        <!-- SVG icon here -->
    </div>
    <h3>Service Name</h3>
    <p>Service description</p>
</div>
```

To remove a service, delete the entire `<div class="service-card">...</div>` block.

---

### Update About Page

**File:** `about.html`

**Sections you can edit:**
1. **Bio** (Line ~40): Update the main description
2. **Approach cards** (Line ~60): Edit the 4 approach pillars
3. **Skills** (Line ~120): Update tools and technologies
4. **Mission** (Line ~180): Change mission statement

---

### Modify Services Descriptions

**File:** `services.html`

Each service has:
- **Badge** (`service-badge`): Category label
- **Title** (`h2`): Service name
- **Intro** (`service-intro`): Service overview
- **Features** (`service-features`): List of what's included
- **Benefits** (`service-benefits`): Why it matters

Simply edit the text within these sections.

---

### Edit Contact Page

**File:** `contact.html`

**What you can edit:**
1. **Contact Details** (Line ~70):
   - Email
   - Response time
   - Services list

2. **FAQ Items** (Line ~160):
```html
<div class="faq-item">
    <h3>Your Question?</h3>
    <p>Your answer.</p>
</div>
```

3. **Form Fields**: Add/remove fields in the form section

---

## 🖼️ Image Customizations

### Add Real Images to Portfolio

**Current state:** Uses gradient placeholders

**To add real images:**

1. Create an `images` folder in your project
2. Add your project images
3. Replace this:
```html
<div class="portfolio-image">
    <div class="portfolio-placeholder ai-placeholder"></div>
</div>
```

With this:
```html
<div class="portfolio-image">
    <img src="images/project-name.jpg" alt="Project name description">
</div>
```

4. Update CSS if needed:
```css
.portfolio-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

---

### Change Favicon

**Current:** `favicon.svg` (blue gradient cube)

**To replace:**

1. Create your own favicon (64x64 recommended)
2. Save as `favicon.svg`, `favicon.png`, or `favicon.ico`
3. Update in all HTML files:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

**Free favicon tools:**
- Favicon.io
- RealFaviconGenerator
- Canva

---

## 📱 Navigation Customization

### Add/Remove Pages

**To add a new page:**

1. Create new HTML file (e.g., `blog.html`)
2. Copy header/footer from existing page
3. Add to navigation in ALL HTML files:

```html
<ul class="nav-menu">
    <li><a href="index.html">Home</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="services.html">Services</a></li>
    <li><a href="portfolio.html">Portfolio</a></li>
    <li><a href="blog.html">Blog</a></li> <!-- NEW -->
    <li><a href="contact.html">Contact</a></li>
</ul>
```

4. Add to footer in all HTML files
5. Add to sitemap.xml

---

### Change Navigation Order

Simply reorder the `<li>` items in the `nav-menu` and footer.

---

## 🎯 Advanced Customizations

### Add Social Media Links

**File:** All HTML files  
**Location:** Footer section

**Add before closing footer:**
```html
<div class="social-links">
    <a href="https://linkedin.com/in/yourprofile" aria-label="LinkedIn">
        <svg><!-- LinkedIn icon --></svg>
    </a>
    <a href="https://github.com/yourusername" aria-label="GitHub">
        <svg><!-- GitHub icon --></svg>
    </a>
</div>
```

**Add CSS:**
```css
.social-links {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
}

.social-links a {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--primary-color);
    border-radius: 50%;
    color: white;
    transition: var(--transition-base);
}

.social-links a:hover {
    transform: translateY(-3px);
    background: var(--primary-dark);
}
```

---

### Add Dark Mode

**This requires more advanced customization:**

1. Add dark mode CSS variables
2. Create toggle button
3. Add JavaScript to manage state
4. Store preference in localStorage

**Tip:** This is a significant enhancement. Consider it for v2.0.

---

### Add Blog Section

1. Create `blog.html` with blog list
2. Create individual blog post pages
3. Add blog card styling
4. Update navigation
5. Consider a simple CMS or manual posts

---

### Integrate Analytics

**Google Analytics:**
```html
<!-- Add before </head> in all pages -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

**Plausible Analytics (privacy-friendly):**
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🔍 SEO Customizations

### Update Meta Descriptions

**Location:** `<head>` section of each page

```html
<meta name="description" content="Your custom description here (150-160 characters)">
```

Make each page unique and compelling!

---

### Update Page Titles

```html
<title>Your Page Title - Your Brand</title>
```

**Best practices:**
- Keep under 60 characters
- Include keywords
- Make unique per page

---

### Add Open Graph Tags

For better social media sharing:

```html
<!-- Add to <head> -->
<meta property="og:title" content="Automata AI - AI Solutions">
<meta property="og:description" content="Professional AI agents and web development">
<meta property="og:image" content="https://yourdomain.com/og-image.jpg">
<meta property="og:url" content="https://yourdomain.com">
<meta property="og:type" content="website">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Automata AI">
<meta name="twitter:description" content="Professional AI solutions">
<meta name="twitter:image" content="https://yourdomain.com/twitter-image.jpg">
```

---

## 💡 Tips & Best Practices

### Testing Changes

1. **Local testing:**
   - Open HTML files directly in browser
   - Or use a local server: `python3 -m http.server 8000`

2. **Before deploying:**
   - Test on multiple browsers
   - Check mobile responsiveness
   - Validate HTML
   - Test all links
   - Spell check content

3. **After deploying:**
   - Test contact form
   - Check page load speed
   - Verify analytics
   - Test on real devices

---

### Version Control

Always commit before making major changes:
```bash
git add .
git commit -m "Before customization: [what you're changing]"
```

---

### Backup

Keep a backup of original files before heavy customization!

---

## 📞 Need Help?

- Check `README.md` for overview
- See `DEPLOYMENT.md` for hosting help  
- Review `QUICKSTART.md` for fast setup
- See `FEATURES.md` for complete feature list

**Contact:** automatadotai@gmail.com

---

**Happy customizing! Make this portfolio truly yours! 🚀**
