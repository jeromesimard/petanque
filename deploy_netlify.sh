#!/bin/bash

echo "========================================"
echo "Deploy Petanque App to Netlify"
echo "========================================"
echo ""

# Check if netlify CLI is installed
if ! command -v netlify &> /dev/null; then
    echo "Installing Netlify CLI..."
    npm install -g netlify-cli
fi

echo "Deploying to Netlify..."
echo ""
echo "This will:"
echo "1. Ask you to login (opens browser)"
echo "2. Deploy your app"
echo "3. Give you a public URL"
echo ""

cd "$(dirname "$0")"
netlify deploy --prod

echo ""
echo "✅ Done! Your app is now live and accessible from anywhere!"
echo ""
