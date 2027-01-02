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
        providerGemini: 'Google Gemini (GRATUIT)',
        providerOpenAI: 'OpenAI GPT-6 Luna (Payant)',
        apiKeyLabel: 'Clé API :',
        apiKeyPlaceholder: 'Votre clé API Google',
        saveButton: 'Enregistrer',
        helpGemini: '<strong>Google Gemini (GRATUIT) :</strong><br>1. Aller sur <a href="https://aistudio.google.com/app/apikey" target="_blank">Google AI Studio</a><br>2. Cliquer sur "Get API Key" (compte Google requis)<br>3. Copier la clé complète (peut commencer par AIza, AQ, ou autres préfixes)<br>4. Gratuit : 60 requêtes/minute',
        helpOpenAI: '<strong>OpenAI (Payant) :</strong><br>Obtenir la clé sur <a href="https://platform.openai.com/api-keys" target="_blank">OpenAI Platform</a><br>Compte payant requis',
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
        showUploadLabel: '📤 Afficher le bouton de téléversement',
        uploadFromGallery: 'Téléverser une Photo',
        marginLabel: 'Écart',
        errorLabel: 'Erreur',
        errorDetection: 'Cochonnet ou boules non détectés. Reprenez la photo.',
        winnerText: 'La boule 1 (en vert) est la plus proche',
        tooClose: 'Trop serré : mesurez',
        checkCircles: 'Vérifiez que les cercles suivent bien le bord des boules.',
        errorHint: 'Veuillez vérifier votre clé API et réessayer.',
        confidenceValues: { high: 'élevée', medium: 'moyenne', low: 'faible' },
        confidenceLabel: 'Confiance',
        technicalDetailsLabel: '🔧 Détails techniques (debug)'
    },
    en: {
        title: 'Pétanque Distance',
        subtitle: 'Which boule is closest?',
        settingsTitle: '⚙️ API Configuration',
        providerLabel: 'AI Provider:',
        providerGemini: 'Google Gemini (FREE)',
        providerOpenAI: 'OpenAI GPT-6 Luna (Paid)',
        apiKeyLabel: 'API Key:',
        apiKeyPlaceholder: 'Your Google API key',
        saveButton: 'Save Key',
        helpGemini: '<strong>Google Gemini (FREE):</strong><br>1. Go to <a href="https://aistudio.google.com/app/apikey" target="_blank">Google AI Studio</a><br>2. Click "Get API Key" (requires Google account)<br>3. Copy the entire key (may start with AIza, AQ, or other prefixes)<br>4. Free tier: 60 requests/minute',
        helpOpenAI: '<strong>OpenAI (Paid):</strong><br>Get key from <a href="https://platform.openai.com/api-keys" target="_blank">OpenAI Platform</a><br>Requires paid account',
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
        showUploadLabel: '📤 Show upload button',
        uploadFromGallery: 'Upload Photo',
        marginLabel: 'Margin',
        errorLabel: 'Error',
        errorDetection: 'Cochonnet or boules not detected. Take the photo again.',
        winnerText: 'Boule 1 (green) is closest',
        tooClose: 'Too close: measure it',
        checkCircles: 'Check that the circles follow the edges of the balls.',
        errorHint: 'Please check your API key and try again.',
        confidenceValues: { high: 'high', medium: 'medium', low: 'low' },
        confidenceLabel: 'Confidence',
        technicalDetailsLabel: '🔧 Technical details (debug)'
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
    document.documentElement.lang = currentLanguage;
    document.getElementById('showUploadText').textContent = t('showUploadLabel');
    document.querySelector('.upload-from-gallery span:last-child').textContent = t('uploadFromGallery');

    // Header
    document.querySelector('h1').textContent = t('title');
    document.querySelector('.subtitle').textContent = t('subtitle');

    // Settings panel
    document.querySelector('.settings-panel h3').textContent = t('settingsTitle');
    document.querySelector('label[for="language"]').textContent = t('languageLabel');
    document.querySelector('label[for="apiProvider"]').textContent = t('providerLabel');
    document.querySelector('label[for="apiKey"]').textContent = t('apiKeyLabel');
    updateApiKeyPlaceholder(document.getElementById('apiProvider').value);
    document.querySelector('.settings-panel button').textContent = t('saveButton');

    // Provider options
    const providerSelect = document.getElementById('apiProvider');
    providerSelect.options[0].text = t('providerGemini');
    providerSelect.options[1].text = t('providerOpenAI');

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
        input.placeholder = t('apiKeyPlaceholder');
    } else if (provider === 'openai') {
        input.placeholder = 'sk-...';
    }
}

function saveApiKey() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const provider = document.getElementById('apiProvider').value;

    if (!apiKey) {
        alert(t('enterKey'));
        return;
    }

    // Basic validation
    if (provider === 'openai' && !apiKey.startsWith('sk-')) {
        alert(t('errorOpenAI'));
        return;
    }

    if (provider === 'gemini') {
        // Google API keys can have various formats: AIza..., AQ..., etc.
        if (apiKey.length < 20) {
            alert(t('errorShort'));
            return;
        }
    }

    localStorage.setItem(API_KEY_STORAGE, apiKey);
    localStorage.setItem(API_PROVIDER_STORAGE, provider);
    alert(t('keySaved'));
    toggleSettings();
}

// Image handling: one step, the analysis starts as soon as the photo is taken
const MAX_IMAGE_SIZE = 1600;

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(t('errorNoImage')));
        image.src = src;
    });
}

async function handleImageSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    try {
        const image = await loadImage(url);
        const scale = Math.min(1, MAX_IMAGE_SIZE / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        currentImage = canvas.toDataURL('image/jpeg', 0.9);

        document.getElementById('preview').src = currentImage;
        document.getElementById('previewSection').classList.remove('hidden');
        document.getElementById('analyzeBtn').classList.add('hidden');
        await analyzeImage();
    } catch (error) {
        displayError(error.message);
    } finally {
        URL.revokeObjectURL(url);
        event.target.value = '';
    }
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
        if (provider === 'gemini') {
            result = await callGeminiAPI(apiKey, currentImage, provider);
        } else {
            result = await callOpenAIAPI(apiKey, currentImage);
        }
        await displayResults(result);
    } catch (error) {
        displayError(error.message);
        document.getElementById('analyzeBtn').classList.remove('hidden'); // retry
    } finally {
        showLoading(false);
        document.getElementById('analyzeBtn').disabled = false;
    }
}

// The AI only locates the balls; all measurements are done in JavaScript
const ANALYSIS_PROMPT = `Locate the balls in this pétanque photo.
- The cochonnet is the small target ball (30mm).
- The boules are the larger metal balls.
Return a tight bounding box around the visible outline of each ball (exclude shadows), as [ymin, xmin, ymax, xmax] normalized to 0-1000.
Reply with JSON only:
{"cochonnet": [ymin, xmin, ymax, xmax], "boules": [[ymin, xmin, ymax, xmax]]}
If there is no cochonnet, set "cochonnet" to null.`;

// Google Gemini Vision API call (FREE TIER AVAILABLE!)
async function callGeminiAPI(apiKey, imageData, provider = 'gemini') {
    // Convert base64 data URL to just the base64 part
    const base64Image = imageData.split(',')[1];
    const mimeType = imageData.split(';')[0].split(':')[1];

    // Use the current working free model
    const model = 'gemini-3.5-flash-lite';

    // Use the correct, working model
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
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
            }],
            generationConfig: { responseMimeType: 'application/json' }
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
            model: 'gpt-6-luna',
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
            reasoning_effort: 'low',
            response_format: { type: 'json_object' },
            max_completion_tokens: 4000
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API request failed');
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// Escape text before inserting it into innerHTML
function escapeHtml(text) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(text).replace(/[&<>"']/g, (char) => entities[char]);
}

// Below this difference the app does not name a winner. To be tuned against a tape measure.
const TOO_CLOSE_MM = 10;
const COCHONNET_MM = 30;

// Convert a normalized bounding box to a circle in image pixels
function toCircle(box, width, height) {
    if (!Array.isArray(box) || box.length !== 4 || !box.every(Number.isFinite)) return null;
    const [ymin, xmin, ymax, xmax] = box;
    const w = (xmax - xmin) * width / 1000;
    const h = (ymax - ymin) * height / 1000;
    if (w <= 0 || h <= 0) return null;
    return { x: (xmin + xmax) * width / 2000, y: (ymin + ymax) * height / 2000, r: (w + h) / 4 };
}

// Edge-to-edge distance from each boule to the cochonnet, closest first
function measure(jack, boules) {
    const mmPerPx = COCHONNET_MM / (2 * jack.r);
    return boules.map((boule) => {
        const px = Math.max(0, Math.hypot(boule.x - jack.x, boule.y - jack.y) - boule.r - jack.r);
        return { ...boule, px, mm: px * mmPerPx };
    }).sort((a, b) => a.px - b.px);
}

// Draw the detected circles on the photo so players can check them at a glance
function annotate(image, jack, boules) {
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0);
    const size = Math.max(image.width, image.height);
    ctx.lineWidth = size / 300;
    ctx.font = `bold ${size / 25}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    [jack, ...boules].forEach((ball, i) => {
        ctx.strokeStyle = ctx.fillStyle = i === 0 ? '#f39c12' : i === 1 ? '#27ae60' : '#e74c3c';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, 2 * Math.PI);
        ctx.stroke();
        if (i > 0) ctx.fillText(i, ball.x, ball.y);
    });
    return canvas.toDataURL('image/jpeg', 0.9);
}

const formatDistance = (px, mm) => `${Math.round(px)} px (≈ ${Math.round(mm)} mm)`;

// Display results
async function displayResults(analysis) {
    const image = await loadImage(currentImage);
    let data;
    try {
        data = JSON.parse(analysis.replace(/```json|```/g, '').trim());
    } catch {
        throw new Error(t('errorDetection'));
    }
    const jack = toCircle(data.cochonnet, image.width, image.height);
    const found = (Array.isArray(data.boules) ? data.boules : [])
        .map((box) => toCircle(box, image.width, image.height)).filter(Boolean);
    if (!jack || found.length === 0) throw new Error(t('errorDetection'));

    const boules = measure(jack, found);
    document.getElementById('preview').src = annotate(image, jack, boules);

    const margin = boules.length > 1 ? boules[1].mm - boules[0].mm : null;
    const tooClose = margin !== null && margin < TOO_CLOSE_MM;
    let html = `<div class="winner">${tooClose ? `📏 ${t('tooClose')}` : `🏆 ${t('winnerText')}`}</div>`;
    boules.forEach((boule, i) => {
        html += `<div class="result-info"><strong>${t('bouleLabel')} ${i + 1}:</strong> ${formatDistance(boule.px, boule.mm)}</div>`;
    });
    if (margin !== null) {
        html += `<div class="result-info"><strong>${t('marginLabel')}:</strong> ${formatDistance(boules[1].px - boules[0].px, margin)}</div>`;
    }
    html += `<div class="recommendation">${t('checkCircles')}</div>`;
    html += `<details class="technical-details"><summary>${t('technicalDetailsLabel')}</summary><pre>${escapeHtml(analysis)}</pre></details>`;

    document.getElementById('resultsContent').innerHTML = html;
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function displayError(message) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');

    resultsContent.innerHTML = `
        <div class="error">
            <strong>${t('errorLabel')}:</strong> ${escapeHtml(message)}
            <br><br>
            ${t('errorHint')}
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
    document.getElementById('uploadInput').value = '';
    document.getElementById('previewSection').classList.add('hidden');
    document.getElementById('resultsSection').classList.add('hidden');

    document.getElementById('imageInput').click();

    // Clear canvas
    const canvas = document.getElementById('annotationCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}
