# Quick Start Guide - FREE Version! 🎉

## Get Your FREE Google Gemini API Key (2 minutes)

1. **Go to Google AI Studio**
   - Visit: https://aistudio.google.com/app/apikey
   - Sign in with your Google account (Gmail, etc.)

2. **Create API Key**
   - Click "Get API Key" or "Create API Key" button
   - Select "Create API key in new project" (or use existing project)
   - Copy the key (starts with `AIza...`)

3. **Important**: This is completely FREE!
   - 60 requests per minute
   - 1,500 requests per day
   - No credit card required
   - No billing setup needed

## Run the App

### Option 1: Double-click (Simplest)
Just double-click `index.html` - it will open in your browser!

### Option 2: Local Server (Better for mobile testing)
```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve

# Then open: http://localhost:8000
```

## First Use

1. App opens → Click ⚙️ **Settings**
2. Select **"Google Gemini (FREE)"** in the dropdown
3. Paste your API key (the `AIza...` one)
4. Click **"Save Key"**
5. Done! Now you can use the app

## Take Your First Photo

1. Click **"Take Photo or Upload"**
2. Take/select a photo showing:
   - The cochonnet (small target ball)
   - 2-3 boules (metal balls)
3. Click **"Analyze Distance"**
4. Wait 2-5 seconds
5. See the winner! 🏆

## Tips for Best Results

✅ **Good photos:**
- Close-up of just the disputed boules + cochonnet
- Clear, well-lit
- Objects clearly visible
- Reasonable camera angle

❌ **Avoid:**
- Photos from too far away
- Multiple groups of boules (confusing)
- Very dark or blurry images
- Extreme angles

## Troubleshooting

**"API request failed" error:**
- Check your API key is correct (starts with `AIza`)
- Make sure you have internet connection
- Try refreshing the page

**"Objects cannot be identified":**
- Photo might be unclear
- Try taking another photo closer up
- Ensure good lighting

**App won't load settings:**
- Clear browser cache
- Try different browser (Chrome, Firefox, Edge)

## Mobile Use

The app works great on phones!

1. Open `index.html` on your phone's browser
2. The camera button will let you take photos directly
3. Same steps as desktop

**Pro tip**: For best mobile experience, serve it locally (option 2 above) or deploy to a website.

## Privacy & Security

- ✅ API key stored ONLY in your browser
- ✅ Photos sent directly to Google (not stored anywhere)
- ✅ No tracking, no analytics, no account needed
- ✅ Completely client-side - no backend server

## Questions?

**Q: Is it really free?**  
A: Yes! Google Gemini has a generous free tier.

**Q: How many photos can I analyze?**  
A: Up to 1,500 per day on the free tier.

**Q: Do I need to sign up for anything?**  
A: Just a Google account (you probably already have one).

**Q: Can I use it offline?**  
A: No, it needs internet to contact Google's AI.

**Q: Will you see my photos?**  
A: No! They go directly from your device to Google's API.

---

Enjoy settling your pétanque disputes! 🎯⚡
