# Deploy to GitHub Pages - Step by Step

Your code is ready! Follow these steps:

## Step 1: Create Repository on GitHub

1. Go to: **https://github.com/new**
2. Fill in:
   - **Repository name:** `petanque` (or `petanque-app`)
   - **Description:** Pétanque distance measurement app
   - **Public** (required for free GitHub Pages)
   - ❌ **DON'T** check "Add a README file"
   - ❌ **DON'T** add .gitignore or license (we already have them)
3. Click **"Create repository"**

## Step 2: Push Your Code

GitHub will show you commands. Use these instead:

```bash
cd /c/work/git/petanque
git remote add origin https://github.com/jeromesimard/petanque.git
git push -u origin main
```

You'll be prompted to login - use your GitHub credentials.

## Step 3: Enable GitHub Pages

1. Go to: **https://github.com/jeromesimard/petanque/settings/pages**
2. Under "Source", select:
   - Branch: **main**
   - Folder: **/ (root)**
3. Click **"Save"**
4. Wait 1-2 minutes

## Step 4: Access Your App!

Your app will be live at:

🎯 **https://jeromesimard.github.io/petanque/**

Open this URL on your phone, configure your API key in settings, and you're done!

---

## If You Get Authentication Errors:

### Option A: Personal Access Token (Recommended)

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it a name: "Petanque App"
4. Check scope: **repo** (full control)
5. Click "Generate token"
6. Copy the token (starts with `ghp_...`)
7. When pushing, use this as password:
   ```bash
   git remote set-url origin https://YOUR_TOKEN@github.com/jeromesimard/petanque.git
   git push -u origin main
   ```

### Option B: SSH Keys

1. Generate SSH key:
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```
2. Add to GitHub: https://github.com/settings/keys
3. Use SSH URL:
   ```bash
   git remote set-url origin git@github.com:jeromesimard/petanque.git
   git push -u origin main
   ```

---

## Quick Check:

✅ Repository created on GitHub?
✅ Code pushed (you see files on GitHub)?
✅ GitHub Pages enabled in settings?
✅ Waited 2-3 minutes?

Then open: **https://jeromesimard.github.io/petanque/**

🎉 Done!
