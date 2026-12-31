# Deployment Guide - Put Your App Online (FREE)

## Option A: GitHub Pages (Recommended - FREE)

### Steps:

1. **Create GitHub account** (if you don't have one)
   - Go to https://github.com/signup

2. **Install GitHub Desktop** (easiest) or use command line
   - Download: https://desktop.github.com/

3. **Using GitHub Desktop:**
   - Open GitHub Desktop
   - File → Add Local Repository → Choose the `petanque` folder
   - Click "Publish repository"
   - Uncheck "Keep this code private" (or keep private, up to you)
   - Click "Publish repository"
   - Go to github.com → Your repositories → petanque
   - Click "Settings" → "Pages"
   - Under "Source", select "main" branch
   - Click "Save"
   - Wait 1-2 minutes
   - Your app will be at: `https://yourusername.github.io/petanque`

4. **Using Command Line:**
   ```bash
   cd /c/work/git/petanque
   git add .
   git commit -m "Initial commit"
   # Create repo on github.com first, then:
   git remote add origin https://github.com/yourusername/petanque.git
   git push -u origin main
   # Then enable Pages in repo settings as above
   ```

**Result:** Your app at `https://yourusername.github.io/petanque`

---

## Option B: Netlify (Super Easy - FREE)

1. Go to https://www.netlify.com/
2. Sign up (can use GitHub account)
3. Drag and drop your `petanque` folder onto Netlify
4. Done! Get a URL like `https://random-name-123.netlify.app`
5. Optional: Change to custom name in settings

**Result:** Instant deployment, automatic HTTPS

---

## Option C: Vercel (Great for developers - FREE)

1. Go to https://vercel.com/
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your `petanque` folder
5. Deploy!

**Result:** Fast, professional hosting with custom domain support

---

## Option D: Firebase Hosting (Google - FREE)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
cd /c/work/git/petanque
firebase init hosting

# Deploy
firebase deploy
```

**Result:** Google's infrastructure, great performance

---

## Comparison:

| Service | Ease | Speed | Features |
|---------|------|-------|----------|
| **Netlify** | ⭐⭐⭐⭐⭐ Easiest | Fast | Drag & drop |
| **GitHub Pages** | ⭐⭐⭐⭐ Easy | Good | Free, unlimited |
| **Vercel** | ⭐⭐⭐⭐ Easy | Very Fast | Auto-deploy |
| **Firebase** | ⭐⭐⭐ Medium | Very Fast | Most powerful |

## Recommendation:

**First time?** → Use **Netlify** (literally drag and drop)  
**Have GitHub?** → Use **GitHub Pages** (most common)  
**Want speed?** → Use **Vercel**

All are 100% FREE for this type of app!

---

## After Deployment:

1. **Share the URL** with anyone
2. **On your phone:**
   - Open the URL in browser
   - Tap Share → "Add to Home Screen"
   - Now it's like a real app!

3. **Configure API key on phone:**
   - Open app on phone
   - Click ⚙️ Settings
   - Enter your Google Gemini API key
   - Start using!

---

## Privacy Note:

All these services just host your HTML/CSS/JS files. They NEVER see:
- Your API key (stored in phone's browser only)
- Your photos (sent directly to Google API)
- Any user data

The app is 100% client-side!
