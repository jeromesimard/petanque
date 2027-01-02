// State management
let currentImage = null;
const API_KEY_STORAGE = 'petanque_api_key';
const API_PROVIDER_STORAGE = 'petanque_api_provider';
const LANGUAGE_STORAGE = 'petanque_language';
const SHOW_UPLOAD_STORAGE = 'petanque_show_upload';

// Translations
const translations = {
    fr: {
        title: 'Distance Pétanque',
        subtitle: 'Quelle boule est la plus proche ?',
        settingsTitle: '⚙️ Configuration API',
        providerLabel: 'Fournisseur IA :',
        providerGeminiLite: 'Google Gemini Flash Lite (GRATUIT - Bon)',
        providerGeminiPro: 'Google Gemini Pro (GRATUIT - Meilleur)',
        providerOpenAI: 'OpenAI GPT-4o (Payant - Le meilleur)',
        apiKeyLabel: 'Clé API :',
        apiKeyPlaceholder: 'Votre clé API Google',
        saveButton: 'Enregistrer',
        helpGemini: '<strong>Google Gemini (GRATUIT) :</strong><br>1. Aller sur <a href="https://aistudio.google.com/app/apikey" target="_blank">Google AI Studio</a><br>2. Cliquer sur "Get API Key" (compte Google requis)<br>3. Copier la clé complète (peut commencer par AIza, AQ, ou autres préfixes)<br>4. Gratuit : 60 requêtes/minute',
        helpOpenAI: '<strong>OpenAI (Payant) :</strong><br>Obtenir la clé sur <a href="https://platform.openai.com/api-keys" target="_blank">OpenAI Platform</a><br>Compte payant requis (~0,01-0,05$ par image)',
        helpStorage: '<em>Votre clé API est stockée localement dans votre navigateur uniquement.</em>',
        uploadButton: 'Prendre une Photo ou Téléverser',
        photoTipsTitle: '📸 Conseils pour des résultats précis :',
        photoTip1: '• Prendre la photo directement au-dessus (vue d\'oiseau)',
        photoTip2: '• Garder l\'appareil parallèle au sol',
        photoTip3: '• Se rapprocher - remplir le cadre avec les boules uniquement',
        photoTip4: '• Bon éclairage, éviter les ombres marquées',
        photoTip5: '• Pour les cas très serrés, l\'app peut suggérer de mesurer',
        analyzeButton: 'Analyser la Distance',
        resultsTitle: 'Résultats',
        anotherPhotoButton: 'Prendre une Autre Photo',
        analyzingText: 'Analyse en cours...',
        settingsButton: '⚙️ Paramètres',
        errorNoKey: 'Veuillez configurer votre clé API dans les paramètres d\'abord',
        errorNoImage: 'Veuillez sélectionner une image d\'abord',
        errorApiKey: 'Clé API invalide. Veuillez vérifier et réessayer.',
        errorShort: 'La clé API semble trop courte. Veuillez vérifier et réessayer.',
        errorOpenAI: 'Format de clé API invalide. Les clés OpenAI commencent par "sk-"',
        keySaved: 'Clé API enregistrée !',
        enterKey: 'Veuillez entrer une clé API',
        cochonnetLabel: 'Cochonnet',
        bouleLabel: 'Boule',
        languageLabel: '🌐 Langue :',
        showUploadLabel: '📤 Afficher le bouton de téléversement :',
        uploadFromGallery: 'Téléverser une Photo'
    },
    en: {
        title: 'Pétanque Distance',
        subtitle: 'Which boule is closest?',
        settingsTitle: '⚙️ API Configuration',
        providerLabel: 'AI Provider:',
        providerGeminiLite: 'Google Gemini Flash Lite (FREE - Good)',
        providerGeminiPro: 'Google Gemini Pro (FREE - Better)',
        providerOpenAI: 'OpenAI GPT-4o (Paid - Best)',
        apiKeyLabel: 'API Key:',
        apiKeyPlaceholder: 'Your Google API key',
        saveButton: 'Save Key',
        helpGemini: '<strong>Google Gemini (FREE):</strong><br>1. Go to <a href="https://aistudio.google.com/app/apikey" target="_blank">Google AI Studio</a><br>2. Click "Get API Key" (requires Google account)<br>3. Copy the entire key (may start with AIza, AQ, or other prefixes)<br>4. Free tier: 60 requests/minute',
        helpOpenAI: '<strong>OpenAI (Paid):</strong><br>Get key from <a href="https://platform.openai.com/api-keys" target="_blank">OpenAI Platform</a><br>Requires paid account (~$0.01-0.05 per image)',
        helpStorage: '<em>Your API key is stored locally in your browser only.</em>',
        uploadButton: 'Take Photo or Upload',
        photoTipsTitle: '📸 Tips for accurate results:',
        photoTip1: '• Take photo directly above (bird\'s eye view)',
        photoTip2: '• Keep camera parallel to ground',
        photoTip3: '• Get close - fill frame with balls only',
        photoTip4: '• Good lighting, avoid harsh shadows',
        photoTip5: '• For very close calls, app may suggest measuring',
        analyzeButton: 'Analyze Distance',
        resultsTitle: 'Results',
        anotherPhotoButton: 'Take Another Photo',
        analyzingText: 'Analyzing image...',
        settingsButton: '⚙️ Settings',
        errorNoKey: 'Please configure your API key in settings first',
        errorNoImage: 'Please select an image first',
        errorApiKey: 'Invalid API key format. Please check and try again.',
        errorShort: 'API key seems too short. Please check and try again.',
        errorOpenAI: 'Invalid API key format. OpenAI keys start with "sk-"',
        keySaved: 'API key saved!',
        enterKey: 'Please enter an API key',
        cochonnetLabel: 'Cochonnet',
        bouleLabel: 'Boule',
        languageLabel: '🌐 Language:',
        showUploadLabel: '📤 Show upload button:',
        uploadFromGallery: 'Upload Photo'
    }
};

let currentLanguage = 'fr'; // Default to French

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Load saved language (default French)
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE) || 'fr';
    currentLanguage = savedLanguage;

    // Load saved API key and provider
    const savedKey = localStorage.getItem(API_KEY_STORAGE);
    const savedProvider = localStorage.getItem(API_PROVIDER_STORAGE) || 'gemini';
    const showUpload = localStorage.getItem(SHOW_UPLOAD_STORAGE) === 'true';

    if (savedKey) {
        document.getElementById('apiKey').value = savedKey;
    } else {
        // Show settings if no API key
        toggleSettings();
    }

    document.getElementById('apiProvider').value = savedProvider;
    document.getElementById('language').value = savedLanguage;
    document.getElementById('showUpload').checked = showUpload;
    updateApiKeyPlaceholder(savedProvider);

    // Apply translations
    applyTranslations();

    // Show/hide upload button based on setting
    toggleUploadButton(showUpload);

    // Setup image input handlers
    document.getElementById('imageInput').addEventListener('change', handleImageSelect);
    document.getElementById('uploadInput').addEventListener('change', handleImageSelect);

    // Setup provider change handler
    document.getElementById('apiProvider').addEventListener('change', (e) => {
        updateApiKeyPlaceholder(e.target.value);
    });

    // Setup language change handler
    document.getElementById('language').addEventListener('change', (e) => {
        changeLanguage(e.target.value);
    });

    // Setup upload toggle handler
    document.getElementById('showUpload').addEventListener('change', (e) => {
        const show = e.target.checked;
        localStorage.setItem(SHOW_UPLOAD_STORAGE, show);
        toggleUploadButton(show);
    });
});

// Language management
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem(LANGUAGE_STORAGE, lang);
    applyTranslations();
}

function t(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}

// Toggle upload button visibility
function toggleUploadButton(show) {
    const uploadSection = document.getElementById('uploadSection');
    if (uploadSection) {
        uploadSection.style.display = show ? 'block' : 'none';
    }
}

function applyTranslations() {
    // Header
    document.querySelector('h1').textContent = t('title');
    document.querySelector('.subtitle').textContent = t('subtitle');

    // Settings panel
    document.querySelector('.settings-panel h3').textContent = t('settingsTitle');
    document.querySelector('label[for="language"]').textContent = t('languageLabel');
    document.querySelector('label[for="apiProvider"]').textContent = t('providerLabel');
    document.querySelector('label[for="apiKey"]').textContent = t('apiKeyLabel');
    document.getElementById('apiKey').placeholder = t('apiKeyPlaceholder');
    document.querySelector('.settings-panel button').textContent = t('saveButton');

    // Provider options
    const providerSelect = document.getElementById('apiProvider');
    providerSelect.options[0].text = t('providerGeminiLite');
    providerSelect.options[1].text = t('providerGeminiPro');
    providerSelect.options[2].text = t('providerOpenAI');

    // Help text
    const helpText = t('helpGemini') + '<br><br>' + t('helpOpenAI') + '<br><br>' + t('helpStorage');
    document.querySelector('.help-text').innerHTML = helpText;

    // Upload section
    document.querySelector('.upload-label span:last-child').textContent = t('uploadButton');
    document.querySelector('.photo-tips strong').textContent = t('photoTipsTitle');
    const tips = document.querySelectorAll('.photo-tips')[0];
    tips.innerHTML = `<strong>${t('photoTipsTitle')}</strong><br>${t('photoTip1')}<br>${t('photoTip2')}<br>${t('photoTip3')}<br>${t('photoTip4')}<br>${t('photoTip5')}`;

    // Buttons
    document.getElementById('analyzeBtn').textContent = t('analyzeButton');
    document.querySelector('#resultsSection h2').textContent = t('resultsTitle');
    document.querySelector('#resultsSection .btn-secondary').textContent = t('anotherPhotoButton');
    document.querySelector('#loading p').textContent = t('analyzingText');
    document.querySelector('footer .btn-settings').textContent = t('settingsButton');
}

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
        alert(t('errorNoKey'));
        toggleSettings();
        return;
    }

    if (!currentImage) {
        alert(t('errorNoImage'));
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
const ANALYSIS_PROMPT = `You are a precise pétanque distance analyzer. Analyze this photo and provide EXACT COORDINATES.

STEP 1 - IDENTIFY OBJECTS AND COORDINATES:
Look at the image dimensions and identify:
- Cochonnet: Estimate its center position as (x, y) coordinates and radius in pixels
- Each Boule: Estimate center position (x, y) and radius in pixels
- Note color/appearance for identification

STEP 2 - DISTANCE ANALYSIS:
For EACH boule:
- Calculate edge-to-edge distance to cochonnet (subtract radii from center distance)
- Convert pixel distance to real-world estimate using boule diameter reference (~73mm standard)
- Consider perspective and camera angle

STEP 3 - DETERMINE WINNER:
Pick the closest boule, even if very close. State margin of victory.

OUTPUT FORMAT (STRICT - must be parseable):

IMAGE_DIMENSIONS: width=[W]px height=[H]px

COCHONNET:
- Position: x=[X]px y=[Y]px
- Radius: [R]px
- Color: [color]

BOULE_1:
- Position: x=[X]px y=[Y]px
- Radius: [R]px
- Color: [color]
- Edge_Distance: [N]px (~[M]mm)
- Confidence: [high/medium/low]

BOULE_2:
- Position: x=[X]px y=[Y]px
- Radius: [R]px
- Color: [color]
- Edge_Distance: [N]px (~[M]mm)
- Confidence: [high/medium/low]

[Additional boules if present...]

WINNER: [Color] boule by approximately [X]mm
MARGIN: [difference between 1st and 2nd]
CONFIDENCE: [high/medium/low]
RECOMMENDATION: [If margin < 5mm, suggest "Use measuring tool for verification"]

NOTES: [Any perspective issues, shadows, or factors affecting accuracy]`;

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

    // Try to parse coordinates and draw visualization
    drawVisualization(analysis);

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
            trimmed.startsWith('MARGIN:') ||
            trimmed.startsWith('CONFIDENCE:') ||
            trimmed.startsWith('RECOMMENDATION:')) {
            formattedHTML += `<div class="distance-info"><strong>${trimmed}</strong></div>`;
        } else if (trimmed.startsWith('- ')) {
            formattedHTML += `<div class="distance-info">${trimmed}</div>`;
        } else if (trimmed && !trimmed.startsWith('IMAGE_') && !trimmed.startsWith('NOTES:')) {
            formattedHTML += `<p>${trimmed}</p>`;
        }
    });

    resultsContent.innerHTML = formattedHTML;
    resultsSection.classList.remove('hidden');

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Parse coordinates from AI response and draw on canvas
function drawVisualization(analysisText) {
    const canvas = document.getElementById('annotationCanvas');
    const img = document.getElementById('preview');

    if (!canvas || !img) return;

    // Set canvas size to match image
    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;
    canvas.style.width = img.width + 'px';
    canvas.style.height = img.height + 'px';

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Parse the analysis for coordinates
    const objects = parseCoordinates(analysisText);

    if (objects.cochonnet && objects.boules.length > 0) {
        // Draw annotations
        drawAnnotations(ctx, objects, canvas.width, canvas.height);
    }
}

// Parse coordinates from AI response
function parseCoordinates(text) {
    const result = {
        cochonnet: null,
        boules: []
    };

    const lines = text.split('\n');
    let currentObject = null;

    for (let line of lines) {
        const trimmed = line.trim();

        // Detect cochonnet
        if (trimmed.startsWith('COCHONNET:')) {
            currentObject = { type: 'cochonnet' };
        }
        // Detect boules
        else if (trimmed.match(/^BOULE_?\d+:/i)) {
            currentObject = { type: 'boule' };
            result.boules.push(currentObject);
        }
        // Parse position
        else if (trimmed.startsWith('- Position:') && currentObject) {
            const match = trimmed.match(/x=(\d+(?:\.\d+)?)px.*?y=(\d+(?:\.\d+)?)px/);
            if (match) {
                currentObject.x = parseFloat(match[1]);
                currentObject.y = parseFloat(match[2]);
            }
        }
        // Parse radius
        else if (trimmed.startsWith('- Radius:') && currentObject) {
            const match = trimmed.match(/(\d+(?:\.\d+)?)px/);
            if (match) {
                currentObject.radius = parseFloat(match[1]);
            }
        }
        // Parse color
        else if (trimmed.startsWith('- Color:') && currentObject) {
            currentObject.color = trimmed.replace('- Color:', '').trim();
        }
        // Parse distance
        else if (trimmed.startsWith('- Edge_Distance:') && currentObject) {
            const match = trimmed.match(/~(\d+(?:\.\d+)?)mm/);
            if (match) {
                currentObject.distance = parseFloat(match[1]);
            }
        }
    }

    // Find cochonnet in boules array and move to cochonnet property
    if (result.boules.length > 0 && result.boules[0].type === 'cochonnet') {
        result.cochonnet = result.boules.shift();
    }

    // If cochonnet still null, check if it was parsed separately
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('COCHONNET:') && !result.cochonnet) {
            // Try to extract from context
            result.cochonnet = { type: 'cochonnet', color: 'red' };
        }
    }

    return result;
}

// Draw measurement annotations on canvas
function drawAnnotations(ctx, objects, width, height) {
    const scale = width / 1000; // Scaling factor

    // Style settings
    ctx.lineWidth = 3 * scale;
    ctx.font = `bold ${16 * scale}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Draw cochonnet
    if (objects.cochonnet && objects.cochonnet.x && objects.cochonnet.y) {
        const c = objects.cochonnet;

        // Draw circle
        ctx.strokeStyle = '#ff0000';
        ctx.fillStyle = 'rgba(255, 0, 0, 0.1)';
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radius || 20, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        // Draw center point
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(c.x, c.y, 5 * scale, 0, 2 * Math.PI);
        ctx.fill();

        // Label
        drawLabel(ctx, c.x, c.y - (c.radius || 20) - 20 * scale, t('cochonnetLabel'), '#ff0000');
    }

    // Draw boules and measurement lines
    objects.boules.forEach((boule, index) => {
        if (!boule.x || !boule.y) return;

        const color = getBouleColor(boule.color || `Boule ${index + 1}`);

        // Draw circle
        ctx.strokeStyle = color;
        ctx.fillStyle = color.replace('rgb', 'rgba').replace(')', ', 0.1)');
        ctx.beginPath();
        ctx.arc(boule.x, boule.y, boule.radius || 40, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        // Draw center point
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(boule.x, boule.y, 5 * scale, 0, 2 * Math.PI);
        ctx.fill();

        // Draw measurement line to cochonnet
        if (objects.cochonnet && objects.cochonnet.x) {
            ctx.strokeStyle = color;
            ctx.setLineDash([10 * scale, 5 * scale]);
            ctx.beginPath();
            ctx.moveTo(boule.x, boule.y);
            ctx.lineTo(objects.cochonnet.x, objects.cochonnet.y);
            ctx.stroke();
            ctx.setLineDash([]);

            // Draw distance label
            const midX = (boule.x + objects.cochonnet.x) / 2;
            const midY = (boule.y + objects.cochonnet.y) / 2;
            const distance = boule.distance || calculateDistance(boule, objects.cochonnet);
            drawLabel(ctx, midX, midY, `${distance.toFixed(1)}mm`, color, true);
        }

        // Label boule
        const label = `${boule.color || 'Boule ' + (index + 1)}`;
        drawLabel(ctx, boule.x, boule.y - (boule.radius || 40) - 20 * scale, label, color);
    });
}

// Helper: Get color for boule
function getBouleColor(colorName) {
    const colorMap = {
        'blue': '#0066ff',
        'yellow': '#ffcc00',
        'red': '#ff0000',
        'green': '#00cc00',
        'metal': '#888888',
        'silver': '#c0c0c0'
    };

    const lower = colorName.toLowerCase();
    for (let key in colorMap) {
        if (lower.includes(key)) {
            return colorMap[key];
        }
    }

    return '#0066ff'; // Default blue
}

// Helper: Draw label with background
function drawLabel(ctx, x, y, text, color, isDistance = false) {
    const padding = 5;
    const metrics = ctx.measureText(text);
    const textWidth = metrics.width;
    const textHeight = 16 * (ctx.canvas.width / 1000);

    // Background
    ctx.fillStyle = isDistance ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(
        x - textWidth / 2 - padding,
        y - textHeight / 2 - padding,
        textWidth + padding * 2,
        textHeight + padding * 2
    );

    // Text
    ctx.fillStyle = isDistance ? color : '#ffffff';
    ctx.fillText(text, x, y);
}

// Helper: Calculate distance between two objects
function calculateDistance(obj1, obj2) {
    const dx = obj2.x - obj1.x;
    const dy = obj2.y - obj1.y;
    const centerDist = Math.sqrt(dx * dx + dy * dy);
    const edgeDist = centerDist - (obj1.radius || 40) - (obj2.radius || 20);
    // Rough conversion: assuming 73mm boule diameter maps to radius in pixels
    const pixelToMm = 73 / ((obj1.radius || 40) * 2);
    return edgeDist * pixelToMm;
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

    // Clear canvas
    const canvas = document.getElementById('annotationCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}
