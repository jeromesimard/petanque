// State management
let currentImage = null;
const API_KEY_STORAGE = 'petanque_api_key';
const API_PROVIDER_STORAGE = 'petanque_api_provider';

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Load saved API key and provider
    const savedKey = localStorage.getItem(API_KEY_STORAGE);
    const savedProvider = localStorage.getItem(API_PROVIDER_STORAGE) || 'gemini';

    if (savedKey) {
        document.getElementById('apiKey').value = savedKey;
    } else {
        // Show settings if no API key
        toggleSettings();
    }

    document.getElementById('apiProvider').value = savedProvider;
    updateApiKeyPlaceholder(savedProvider);

    // Setup image input handler
    document.getElementById('imageInput').addEventListener('change', handleImageSelect);

    // Setup provider change handler
    document.getElementById('apiProvider').addEventListener('change', (e) => {
        updateApiKeyPlaceholder(e.target.value);
    });
});

// Settings management
function toggleSettings() {
    const panel = document.getElementById('settingsPanel');
    panel.classList.toggle('active');
}

function updateApiKeyPlaceholder(provider) {
    const input = document.getElementById('apiKey');
    if (provider === 'gemini') {
        input.placeholder = 'Your Google API key';
    } else if (provider === 'openai') {
        input.placeholder = 'sk-...';
    }
}

function saveApiKey() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const provider = document.getElementById('apiProvider').value;

    if (!apiKey) {
        alert('Please enter an API key');
        return;
    }

    // Basic validation
    if (provider === 'openai' && !apiKey.startsWith('sk-')) {
        alert('Invalid API key format. OpenAI keys start with "sk-"');
        return;
    }

    if (provider === 'gemini') {
        // Google API keys can have various formats: AIza..., AQ..., etc.
        if (apiKey.length < 20) {
            alert('API key seems too short. Please check and try again.');
            return;
        }
    }

    localStorage.setItem(API_KEY_STORAGE, apiKey);
    localStorage.setItem(API_PROVIDER_STORAGE, provider);
    alert('API key saved!');
    toggleSettings();
}

// Image handling
function handleImageSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        currentImage = e.target.result;

        // Show preview
        const preview = document.getElementById('preview');
        preview.src = currentImage;

        document.getElementById('previewSection').classList.remove('hidden');
        document.getElementById('resultsSection').classList.add('hidden');
    };

    reader.readAsDataURL(file);
}

// Main analysis function
async function analyzeImage() {
    const apiKey = localStorage.getItem(API_KEY_STORAGE);
    const provider = localStorage.getItem(API_PROVIDER_STORAGE) || 'gemini';

    if (!apiKey) {
        alert('Please configure your API key in settings first');
        toggleSettings();
        return;
    }

    if (!currentImage) {
        alert('Please select an image first');
        return;
    }

    // Show loading, hide results
    showLoading(true);
    document.getElementById('resultsSection').classList.add('hidden');
    document.getElementById('analyzeBtn').disabled = true;

    try {
        let result;
        if (provider === 'gemini' || provider === 'gemini-pro') {
            result = await callGeminiAPI(apiKey, currentImage, provider);
        } else {
            result = await callOpenAIAPI(apiKey, currentImage);
        }
        displayResults(result);
    } catch (error) {
        displayError(error.message);
    } finally {
        showLoading(false);
        document.getElementById('analyzeBtn').disabled = false;
    }
}

// Shared prompt for both APIs
const ANALYSIS_PROMPT = `You are a precise pétanque distance analyzer. Analyze this photo carefully:

STEP 1 - IDENTIFY OBJECTS:
- Locate the cochonnet (small target ball, usually white, yellow, or red)
- Identify all boules (larger metal balls, typically 7-8cm diameter)
- Note the color/appearance of each boule for identification

STEP 2 - DISTANCE ANALYSIS:
For EACH boule, measure the distance to the cochonnet by:
- Identifying the closest edge of the boule to the closest edge of the cochonnet
- Estimating distance in relative terms (use boule diameter as reference ~7-8cm)
- Considering the camera angle and perspective distortion
- Using visual cues like shadows, ground texture, and apparent size

STEP 3 - COMPARISON:
Compare all distances and determine which is truly closest. Even if the difference is very small (under 1cm), you MUST pick a winner based on your best visual analysis.

IMPORTANT: 
- Look at edges, not centers of balls
- Account for perspective - balls closer to camera appear larger
- Use the ground surface and shadows as additional depth cues
- If truly impossible to determine (less than 2-3mm difference in photo), state "TOO CLOSE TO CALL - MEASURE REQUIRED"

OUTPUT FORMAT:

COCHONNET: [location, color, size reference]

BOULE 1 (Color): 
- Visual distance: [X boule-diameters or Xcm]
- Confidence: [high/medium/low]
- Notes: [perspective, shadows, visible edge distance]

BOULE 2 (Color):
- Visual distance: [X boule-diameters or Xcm]  
- Confidence: [high/medium/low]
- Notes: [perspective, shadows, visible edge distance]

[Additional boules if present...]

WINNER: [Color] boule is closest by approximately [X]cm
CONFIDENCE: [high/medium/low]
MARGIN: [The difference between 1st and 2nd place]

If distances are within measurement error, state: "TOO CLOSE TO CALL - Use measuring tool"`;

// Google Gemini Vision API call (FREE TIER AVAILABLE!)
async function callGeminiAPI(apiKey, imageData, provider = 'gemini') {
    // Convert base64 data URL to just the base64 part
    const base64Image = imageData.split(',')[1];
    const mimeType = imageData.split(';')[0].split(':')[1];

    // Choose model based on provider selection
    const model = provider === 'gemini-pro' ? 'gemini-3.5-pro' : 'gemini-3.5-flash-lite';

    // Use the correct, working model
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [{
                parts: [
                    { text: ANALYSIS_PROMPT },
                    {
                        inline_data: {
                            mime_type: mimeType,
                            data: base64Image
                        }
                    }
                ]
            }]
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Gemini API request failed');
    }

    const data = await response.json();

    // Old API format response
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        return data.candidates[0].content.parts[0].text;
    }

    throw new Error('Unexpected API response format');
}

// OpenAI Vision API call (PAID ONLY)
async function callOpenAIAPI(apiKey, imageData) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-4o',
            messages: [
                {
                    role: 'user',
                    content: [
                        { type: 'text', text: ANALYSIS_PROMPT },
                        {
                            type: 'image_url',
                            image_url: {
                                url: imageData,
                                detail: 'high'
                            }
                        }
                    ]
                }
            ],
            max_tokens: 500
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API request failed');
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// Display results
function displayResults(analysis) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');

    // Parse the analysis to highlight the winner
    const lines = analysis.split('\n');
    let formattedHTML = '';

    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.startsWith('WINNER:')) {
            const winner = trimmed.replace('WINNER:', '').trim();
            formattedHTML += `<div class="winner">🏆 ${winner}</div>`;
        } else if (trimmed.startsWith('COCHONNET:') ||
            trimmed.startsWith('BOULE') ||
            trimmed.startsWith('CONFIDENCE:')) {
            formattedHTML += `<div class="distance-info"><strong>${trimmed}</strong></div>`;
        } else if (trimmed) {
            formattedHTML += `<p>${trimmed}</p>`;
        }
    });

    resultsContent.innerHTML = formattedHTML;
    resultsSection.classList.remove('hidden');

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function displayError(message) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');

    resultsContent.innerHTML = `
        <div class="error">
            <strong>Error:</strong> ${message}
            <br><br>
            Please check your API key and try again.
        </div>
    `;

    resultsSection.classList.remove('hidden');
}

// UI helpers
function showLoading(show) {
    document.getElementById('loading').classList.toggle('hidden', !show);
}

function reset() {
    currentImage = null;
    document.getElementById('imageInput').value = '';
    document.getElementById('previewSection').classList.add('hidden');
    document.getElementById('resultsSection').classList.add('hidden');
}
