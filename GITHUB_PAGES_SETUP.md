# GitHub Pages Setup - Step by Step

Your code is committed locally! Now let's push it to GitHub and enable Pages.

## ✅ Files are ready and committed locally

## 📤 Next Steps:

### Option A: Using GitHub Desktop (Easiest)

1. **Download GitHub Desktop** (if you don't have it)
   - https://desktop.github.com/

2. **Open GitHub Desktop**
   - File → Add Local Repository
   - Choose: `C:\work\git\petanque`
   - Click "Add Repository"

3. **Publish to GitHub**
   - Click "Publish repository" button (top right)
   - Repository name: `petanque`
   - Uncheck "Keep this code private" (or keep private, up to you)
   - Click "Publish repository"

4. **Enable GitHub Pages**
   - In GitHub Desktop, click "View on GitHub" button
   - Or go to: https://github.com/YOUR_USERNAME/petanque
   - Click "Settings" tab
   - Scroll down to "Pages" (left sidebar)
   - Under "Source", select branch: `master` (or `main`)
   - Click "Save"
   - Wait 1-2 minutes

5. **Get your URL**
   - Refresh the Pages settings page
   - Your app will be at: `https://YOUR_USERNAME.github.io/petanque/`
   - Copy this URL and open on your phone!

---

### Option B: Using Command Line

```bash
# 1. Create a new repository on github.com first
#    Go to https://github.com/new
#    Name it: petanque
#    Don't initialize with anything
#    Click "Create repository"

# 2. Push your code (replace YOUR_USERNAME)
cd /c/work/git/petanque
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/petanque.git
git push -u origin main

# 3. Enable GitHub Pages
#    Go to: https://github.com/YOUR_USERNAME/petanque/settings/pages
#    Under "Source", select branch: main
#    Click Save

# 4. Access your app at:
#    https://YOUR_USERNAME.github.io/petanque/
```

---

### Option C: Using GitHub CLI (gh)

```bash
# Install gh from: https://cli.github.com/
# Then:

cd /c/work/git/petanque
gh repo create petanque --public --source=. --push

# Enable Pages
gh api repos/{owner}/{repo}/pages -X POST -f "source[branch]=main"

# Your app will be at:
# https://YOUR_USERNAME.github.io/petanque/
```

---

## 🎯 After Setup

Once GitHub Pages is enabled:
- ✅ Your app is live at a public URL
- ✅ Access from any device
- ✅ No firewall issues
- ✅ Free SSL certificate (https)
- ✅ Updates automatically when you push changes

Just open the URL on your phone and configure your API key in settings!

---

## Troubleshooting

**"Repository already exists"**
- Use a different name, or delete the existing repo first

**"Permission denied"**
- You need to authenticate with GitHub
- GitHub Desktop handles this automatically
- Command line: use `gh auth login` or setup SSH keys

**"404 Not Found" after enabling Pages**
- Wait 2-3 minutes for GitHub to build and deploy
- Check that the branch name matches (main vs master)
- Make sure index.html is in the root directory (it is!)

**Pages not showing up in settings**
- Make sure the repository is public (or you have GitHub Pro for private repos)
- Repository must have at least one commit (we have that!)

---

## 🚀 Fastest Alternative: Netlify Drop

If GitHub seems complicated, literally just:
1. Go to https://app.netlify.com/drop
2. Drag your `petanque` folder
3. Done! Get instant URL

Both work great - your choice! 🎯
