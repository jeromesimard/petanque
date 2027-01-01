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
        if (provider === 'gemini') {
            result = await callGeminiAPI(apiKey, currentImage);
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
const ANALYSIS_PROMPT = `You are analyzing a pétanque game photo. Your task is to:

1. Identify the cochonnet (small target ball, usually white or yellow)
2. Identify the boules (larger metal balls, usually 2-3 visible)
3. Estimate the relative distance from each boule to the cochonnet
4. Determine which boule is closest

Please respond in this exact format:

COCHONNET: [describe location and appearance]
BOULE 1: [color/team] - Distance: [estimate in cm or qualitative description]
BOULE 2: [color/team] - Distance: [estimate in cm or qualitative description]
[BOULE 3: if present]

WINNER: [which boule/team is closest]
CONFIDENCE: [high/medium/low]

If the image is unclear or objects cannot be identified, explain why.`;

// Google Gemini Vision API call (FREE TIER AVAILABLE!)
async function callGeminiAPI(apiKey, imageData) {
    // Convert base64 data URL to just the base64 part
    const base64Image = imageData.split(',')[1];
    const mimeType = imageData.split(';')[0].split(':')[1];

    // Use the correct, working model: gemini-3.5-flash-lite
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`, {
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
