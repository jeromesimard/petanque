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
        drawLabel(ctx, c.x, c.y - (c.radius || 20) - 20 * scale, 'Cochonnet', '#ff0000');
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
