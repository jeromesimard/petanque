# Pétanque Distance Measurement App

A simple web app to determine which boule is closest to the cochonnet in pétanque disputes.

## Features

- 📷 Take photos directly or upload existing images
- 🤖 AI-powered analysis using Google Gemini (FREE) or OpenAI GPT-4 Vision
- 💰 **FREE tier available** with Google Gemini API
- 📱 Mobile-friendly progressive web app
- 🔒 API key stored locally (never sent to our servers)
- ⚡ Fast and simple to use

## Setup (FREE Option!)

### Option 1: Google Gemini (FREE - Recommended)
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API Key" or "Create API Key"
4. Copy your key (starts with `AIza...`)
5. Open `index.html` in a browser
6. Click Settings (⚙️), select "Google Gemini", and paste your key
7. Take or upload a photo and click "Analyze Distance"

**Free tier limits:** 60 requests per minute (more than enough!)

### Option 2: OpenAI (Paid)
1. Get an API key from [platform.openai.com](https://platform.openai.com/api-keys)
2. Requires paid account (~$0.01-0.05 per analysis)
3. Follow steps 5-7 above

## Usage

The app works best when:
- Photo includes 2-3 boules and the cochonnet
- Objects are clearly visible
- Reasonable lighting conditions
- Close-up framing (reduces perspective distortion)

## Technical Details

- Pure vanilla HTML/CSS/JavaScript
- No build process required
- Supports Google Gemini Vision API (free) and OpenAI GPT-4o Vision API (paid)
- Client-side only (no backend needed)
- Can be hosted as static files

## Local Development

Simply open `index.html` in a browser. For better local testing with PWA features:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## Deployment

Upload all files to any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting
- Or any web server

## Cost

**Google Gemini (Recommended):** FREE! Generous free tier with 60 requests/minute.

**OpenAI GPT-4o:** Paid only (~$0.01-0.05 per analysis depending on image size).

Your API key, your usage, your control.

## Privacy

- API key stored only in your browser's localStorage
- Images sent directly to OpenAI API (not stored anywhere else)
- No server-side code or database
- No tracking or analytics

## Future Enhancements

- [ ] Support for Claude Vision API as alternative
- [ ] Offline mode with local ML models
- [ ] Distance calibration using reference objects
- [ ] Multi-language support
- [ ] Photo annotations showing measurements
- [ ] Game score tracking

## License

MIT
