# Deployment Guide - E-Learning System

This guide covers how to deploy your E-Learning System frontend to various hosting platforms.

## 📦 Pre-Deployment Checklist

1. **Build the project:**
   ```bash
   npm run build
   ```
   This creates an optimized production build in the `dist` folder.

2. **Test the build locally:**
   ```bash
   npm run preview
   ```
   Verify everything works before deploying.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Steps:**

1. **Install Vercel CLI (optional):**
   ```bash
   npm i -g vercel
   ```

2. **Deploy via CLI:**
   ```bash
   vercel
   ```
   Follow the prompts and your site will be live!

3. **Or deploy via Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Vite and deploy
   - The `vercel.json` file is already configured

**Benefits:**
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Automatic deployments on git push
- ✅ Custom domain support
- ✅ Global CDN

---

### Option 2: Netlify

**Steps:**

1. **Install Netlify CLI (optional):**
   ```bash
   npm i -g netlify-cli
   ```

2. **Deploy via CLI:**
   ```bash
   netlify deploy --prod
   ```
   Or for a preview:
   ```bash
   netlify deploy
   ```

3. **Or deploy via Netlify Dashboard:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub
   - Click "New site from Git"
   - Select your repository
   - Build settings:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - The `netlify.toml` file is already configured

**Benefits:**
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Continuous deployment
- ✅ Form handling (if needed later)

---

### Option 3: GitHub Pages

**Steps:**

1. **Install gh-pages package:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json scripts:**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js base:**
   ```js
   base: '/your-repo-name/',  // Replace with your GitHub repo name
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to your repo on GitHub
   - Settings → Pages
   - Source: `gh-pages` branch
   - Your site will be at: `https://username.github.io/repo-name`

---

### Option 4: Firebase Hosting

**Steps:**

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase:**
   ```bash
   firebase login
   ```

3. **Initialize Firebase:**
   ```bash
   firebase init hosting
   ```
   - Select "dist" as public directory
   - Configure as single-page app: Yes
   - Don't overwrite index.html: No

4. **Deploy:**
   ```bash
   firebase deploy
   ```

---

### Option 5: Traditional Web Hosting (cPanel, Shared Hosting)

**Steps:**

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Upload the `dist` folder contents:**
   - Connect via FTP/SFTP
   - Upload all files from `dist` to `public_html` or `www` folder

3. **Create `.htaccess` file** (for Apache):
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

---

### Option 6: AWS S3 + CloudFront

**Steps:**

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket:**
   - Enable static website hosting
   - Set index document: `index.html`

3. **Upload `dist` contents to S3**

4. **Create CloudFront distribution** for CDN

5. **Configure error pages** to redirect to `index.html` (for React Router)

---

## 🔧 Environment Variables (if needed)

If you need environment variables:

1. Create `.env` file:
   ```
   VITE_API_URL=https://your-api-url.com
   ```

2. Access in code:
   ```js
   const apiUrl = import.meta.env.VITE_API_URL
   ```

3. For hosting platforms, add variables in their dashboard settings.

---

## 📝 Post-Deployment

1. **Test all routes** - Make sure React Router works (try direct URLs)
2. **Check console** for errors
3. **Test on mobile** devices
4. **Verify HTTPS** is working
5. **Set up custom domain** (optional)

---

## 🐛 Troubleshooting

**Issue: 404 errors on direct route access**
- Solution: Ensure redirect rules are configured (already done in config files)

**Issue: Assets not loading**
- Solution: Check `base` in `vite.config.js` (set to `./` for relative paths)

**Issue: Build fails**
- Solution: Run `npm install` to ensure all dependencies are installed

**Issue: Blank page**
- Solution: Check browser console for errors, verify build completed successfully

---

## 📊 Recommended Hosting Platforms

| Platform | Best For | Difficulty | Cost |
|----------|----------|------------|------|
| **Vercel** | React apps, quick setup | ⭐ Easy | Free tier available |
| **Netlify** | JAMstack, forms | ⭐ Easy | Free tier available |
| **GitHub Pages** | Open source projects | ⭐⭐ Medium | Free |
| **Firebase** | Google ecosystem | ⭐⭐ Medium | Free tier available |
| **AWS S3** | Enterprise, scaling | ⭐⭐⭐ Hard | Pay as you go |

---

## 🎯 Quick Start Recommendation

**For beginners:** Start with **Vercel** or **Netlify** - both are free and very easy to set up!

1. Push your code to GitHub
2. Connect to Vercel/Netlify
3. Deploy with one click
4. Done! 🎉

---

Need help? Check the hosting platform's documentation or reach out for support.


