# Deployment Guide for Automata AI Portfolio

This guide will help you deploy your professional portfolio website to GitHub Pages or Netlify.

## 📋 Prerequisites

- A GitHub account
- Git installed on your computer (optional for Netlify)
- Your repository ready to deploy

## 🌐 Option 1: GitHub Pages (Free)

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Initialize git in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Automata AI portfolio"
   ```
3. Add your GitHub repository as remote:
   ```bash
   git remote add origin https://github.com/yourusername/repository-name.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under "Source", select `main` branch
4. Click **Save**
5. Wait a few minutes and your site will be live at:
   `https://yourusername.github.io/repository-name`

### Step 3: Update URLs

After deployment, update these files with your actual URL:
- `robots.txt` - Change `yourdomain.com` to your GitHub Pages URL
- `sitemap.xml` - Change all `yourdomain.com` to your GitHub Pages URL

### Step 4: Custom Domain (Optional)

1. Purchase a domain name
2. Add a `CNAME` file to your repository with your domain:
   ```
   www.yourdomain.com
   ```
3. In your domain registrar, add these DNS records:
   - Type: A, Name: @, Value: 185.199.108.153
   - Type: A, Name: @, Value: 185.199.109.153
   - Type: A, Name: @, Value: 185.199.110.153
   - Type: A, Name: @, Value: 185.199.111.153
   - Type: CNAME, Name: www, Value: yourusername.github.io

## 🚀 Option 2: Netlify (Recommended)

Netlify offers better performance, automatic form handling, and easier deployment.

### Step 1: Sign Up

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up with your GitHub account

### Step 2: Deploy

#### Method A: Git Integration (Recommended)

1. Push your code to GitHub (see GitHub Pages Step 1 above)
2. In Netlify dashboard, click **Add new site** → **Import an existing project**
3. Choose **GitHub** and authorize Netlify
4. Select your repository
5. Configure build settings:
   - Build command: (leave empty)
   - Publish directory: `/`
6. Click **Deploy site**
7. Your site will be live in 1-2 minutes at a Netlify URL like:
   `https://random-name-12345.netlify.app`

#### Method B: Drag and Drop

1. In Netlify dashboard, find the drag-and-drop area
2. Simply drag your project folder
3. Your site will be live instantly

### Step 3: Custom Domain on Netlify

1. In your site dashboard, go to **Domain settings**
2. Click **Add custom domain**
3. Enter your domain name
4. Follow the DNS configuration instructions provided by Netlify

### Step 4: Enable Form Submissions

The contact form is already configured for Netlify Forms!
After deployment:

1. Go to **Site settings** → **Forms**
2. Form submissions will appear in the **Forms** tab
3. You'll receive email notifications for new submissions

### Step 5: Update URLs

After getting your final domain:
- Update `robots.txt` with your Netlify URL
- Update `sitemap.xml` with your Netlify URL
- Update your email address if needed

## ✉️ Contact Form Setup

### For Netlify
✅ **Already configured!** The contact form works automatically with Netlify Forms.

### For GitHub Pages
You need to integrate a form service:

#### Option 1: Formspree
1. Sign up at [Formspree](https://formspree.io/)
2. Create a new form
3. Replace the form action in `contact.html`:
   ```html
   <form action="https://formspree.io/f/yourformid" method="POST">
   ```

#### Option 2: FormSubmit
1. Update form action in `contact.html`:
   ```html
   <form action="https://formsubmit.co/youremail@example.com" method="POST">
   ```

## 🔧 Post-Deployment Checklist

- [ ] Test all pages and navigation
- [ ] Test contact form submission
- [ ] Verify responsive design on mobile
- [ ] Check page load speed
- [ ] Test all internal links
- [ ] Verify email links work
- [ ] Update sitemap.xml with correct domain
- [ ] Update robots.txt with correct domain
- [ ] Submit sitemap to Google Search Console
- [ ] Test portfolio filtering functionality
- [ ] Verify all images/placeholders display correctly

## 🎨 Customization After Deployment

### Adding Portfolio Projects

1. Open `portfolio.html`
2. Duplicate an existing `<article class="portfolio-item">` block
3. Update the content:
   - Change `data-category` (ai/web/creative/ads)
   - Update title, description, tools, and outcome
   - Change category badge and placeholder class

### Updating Content

1. Edit HTML files directly
2. Commit and push changes:
   ```bash
   git add .
   git commit -m "Update portfolio/content"
   git push
   ```
3. Changes will auto-deploy on both GitHub Pages and Netlify (if using Git integration)

### Changing Colors

1. Edit `css/style.css`
2. Update CSS custom properties in `:root`
3. Commit and push changes

## 📊 Analytics Setup (Optional)

### Google Analytics

1. Sign up at [Google Analytics](https://analytics.google.com/)
2. Get your tracking ID
3. Add before closing `</head>` tag in all HTML files:
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

## 🔐 Security Best Practices

- ✅ HTTPS is automatic on both GitHub Pages and Netlify
- ✅ Security headers are configured in `netlify.toml`
- ✅ Form spam protection via Netlify's built-in honeypot
- Keep email address updated
- Never commit sensitive information

## 🐛 Troubleshooting

### Site not loading
- Check repository name in GitHub settings
- Ensure `index.html` is in root directory
- Wait 5-10 minutes after first deployment

### Form not working
- **GitHub Pages**: Add form service integration
- **Netlify**: Check Forms tab in dashboard
- Verify `data-netlify="true"` attribute exists

### Broken links
- Use relative paths (e.g., `about.html`, not `/about.html`)
- Check for typos in file names
- Ensure all files are committed and pushed

### Mobile display issues
- Clear browser cache
- Test in multiple browsers
- Check CSS media queries

## 📞 Support

For deployment issues:
- GitHub Pages: [GitHub Pages Documentation](https://docs.github.com/pages)
- Netlify: [Netlify Documentation](https://docs.netlify.com/)

For website customization:
- Email: automatadotai@gmail.com

---

**Congratulations on deploying your professional portfolio! 🎉**
