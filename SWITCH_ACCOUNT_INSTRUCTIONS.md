# Switch GitHub Account - Simple Fix

You're trying to push as `jaydevstack` but need to push as `jeromesimard`.

## Quick Solution: Use Personal Access Token

### Step 1: Create Token for jeromesimard

1. **Login to GitHub as jeromesimard**: https://github.com/login
2. Go to: https://github.com/settings/tokens
3. Click **"Generate new token"** → **"Generate new token (classic)"**
4. Settings:
   - Note: `Petanque App`
   - Expiration: `90 days` (or longer)
   - Scopes: Check **`repo`** (gives full repo access)
5. Click **"Generate token"**
6. **COPY THE TOKEN** (starts with `ghp_...`) - you can't see it again!

### Step 2: Push with Token

```bash
cd /c/work/git/petanque

# Update remote URL to use token
git remote set-url origin https://YOUR_TOKEN_HERE@github.com/jeromesimard/petanque.git

# Push
git push -u origin main
```

Replace `YOUR_TOKEN_HERE` with the token you just created.

---

## Alternative: Remove Stored Credentials

### Windows Credential Manager:

1. Press `Windows + R`
2. Type: `control /name Microsoft.CredentialManager`
3. Click **"Windows Credentials"**
4. Look for `git:https://github.com` or similar
5. Click it → **"Remove"**
6. Try `git push` again - it will ask for credentials
7. Use **jeromesimard** username and token as password

### Or use this command:

```bash
# List credentials
cmdkey /list | findstr github

# Delete (replace TARGET_NAME with what you found above)
cmdkey /delete:"TARGET_NAME"
```

---

## Alternative: Use SSH Instead

If you have SSH keys set up for jeromesimard:

```bash
cd /c/work/git/petanque
git remote set-url origin git@github.com:jeromesimard/petanque.git
git push -u origin main
```

---

## What I Already Did:

✅ Set local git config:
- Name: `jeromesimard`
- Email: `jerome.simard@example.com` (update if different)

You can update the email if needed:
```bash
cd /c/work/git/petanque
git config user.email "your_actual_email@example.com"
```

---

## Recommended Approach:

**Use Personal Access Token** (Step 1 & 2 above) - it's the simplest and most reliable.

Once you've created the token, just run:
```bash
cd /c/work/git/petanque
git remote set-url origin https://YOUR_TOKEN@github.com/jeromesimard/petanque.git
git push -u origin main
```

That's it! 🚀
