# Automata AI - Professional Portfolio Website

A premium, watermark-free personal portfolio website for AI agents, web development, digital creatives, and advertising services.

## 🌟 Features

- **Modern Design**: Clean, professional UI with smooth animations
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **SEO-Friendly**: Semantic HTML with proper meta tags
- **Accessible**: ARIA labels, alt text, and keyboard navigation
- **No Platform Branding**: 100% watermark-free
- **Easy to Deploy**: Ready for GitHub Pages or Netlify

## 🎨 Design System

- **Color Palette**: Blues, teals, and soft neutrals with vivid accents
- **Typography**: 
  - Primary: Inter (clean sans-serif)
  - Display: Space Grotesk (distinctive headings)
- **Layout**: Minimal, spacious, and professional
- **Animations**: Subtle, smooth, non-distracting

## 📄 Pages

1. **Home** - Hero section, services overview, and why choose us
2. **About** - Bio, approach, tools & skills
3. **Services** - Detailed service descriptions
4. **Portfolio** - Project showcase with filtering (easily editable)
5. **Contact** - Contact form and FAQ
6. **Privacy Policy** - Complete professional privacy policy

## 🚀 Deployment

### GitHub Pages

1. Push this repository to GitHub
2. Go to repository Settings → Pages
3. Set source to `main` branch
4. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Connect your Git repository
4. Build settings:
   - Build command: (leave empty)
   - Publish directory: `/`
5. Click "Deploy site"

**Netlify Form Integration**: The contact form is pre-configured for Netlify Forms. It will work automatically once deployed to Netlify.

For GitHub Pages or other hosting, you may need to integrate a form service like:
- Formspree
- Form backend API
- Email service integration

## ✏️ Customization

### Portfolio Projects (Easy to Edit)

Open `portfolio.html` and find the portfolio grid section. Each project follows this structure:

```html
<article class="portfolio-item" data-category="ai">
    <div class="portfolio-image">
        <div class="portfolio-placeholder ai-placeholder"></div>
    </div>
    <div class="portfolio-content">
        <span class="portfolio-category">AI & Automation</span>
        <h3>Project Title</h3>
        <p>Project description...</p>
        <div class="portfolio-meta">
            <div class="tools-used">
                <strong>Tools:</strong> Tool list
            </div>
            <div class="outcome">
                <strong>Demo Result:</strong> Result description
            </div>
        </div>
    </div>
</article>
```

**Categories available**: `ai`, `web`, `creative`, `ads`

### Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #0ea5e9;
    --accent-color: #06b6d4;
    /* ... */
}
```

### Contact Email

Update in all HTML files:
- Replace `automatadotai@gmail.com` with your email

### Content

All text content can be directly edited in the HTML files.

## 📁 File Structure

```
/
├── index.html          # Home page
├── about.html          # About page
├── services.html       # Services page
├── portfolio.html      # Portfolio page
├── contact.html        # Contact page
├── privacy.html        # Privacy policy
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   ├── main.js         # Main JavaScript
│   ├── portfolio.js    # Portfolio filtering
│   └── contact.js      # Contact form handling
└── README.md           # This file
```

## 🔧 Technologies Used

- HTML5
- CSS3 (Custom properties, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- Google Fonts (Inter, Space Grotesk)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Contact

For inquiries or support:
- Email: automatadotai@gmail.com

## 📄 License

All rights reserved. See LICENSE file for details.

---

**Automata AI** - Intelligent Digital Solutions Powered by AI
