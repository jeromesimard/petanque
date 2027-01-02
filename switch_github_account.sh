#!/bin/bash

echo "========================================="
echo "Switch to jeromesimard GitHub Account"
echo "========================================="
echo ""

cd /c/work/git/petanque

# Set git config for this repo only
git config user.name "jeromesimard"

echo "Enter your email for jeromesimard account:"
read -r EMAIL
git config user.email "$EMAIL"

echo ""
echo "✅ Git config updated for this repository:"
echo "   Name: $(git config user.name)"
echo "   Email: $(git config user.email)"
echo ""

# Clear Windows Credential Manager for GitHub
echo "Clearing stored GitHub credentials..."
cmdkey /list | grep -i "git:https://github.com" | awk -F': ' '{print $2}' | while read -r target; do
    cmdkey /delete:"$target" 2>/dev/null
done

echo ""
echo "✅ Credentials cleared. Next git push will prompt for login."
echo ""
echo "Now try:"
echo "  git push -u origin main"
echo ""
echo "When prompted, use jeromesimard credentials."
