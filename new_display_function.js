// Display results - simplified for end users
function displayResults(analysis) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');
    
    // Parse the analysis to extract key information
    const lines = analysis.split('\n');
    let winner = '';
    let margin = '';
    let confidence = '';
    let recommendation = '';
    let boules = [];
    let currentBoule = null;
    
    lines.forEach(line => {
        const trimmed = line.trim();
        
        // Extract winner
        if (trimmed.startsWith('WINNER:')) {
            winner = trimmed.replace('WINNER:', '').trim();
        } 
        // Extract margin
        else if (trimmed.startsWith('MARGIN:')) {
            margin = trimmed.replace('MARGIN:', '').trim();
        } 
        // Extract confidence
        else if (trimmed.startsWith('CONFIDENCE:')) {
            confidence = trimmed.replace('CONFIDENCE:', '').trim();
        } 
        // Extract recommendation
        else if (trimmed.startsWith('RECOMMENDATION:')) {
            recommendation = trimmed.replace('RECOMMENDATION:', '').trim();
        }
        // Extract boule information
        else if (trimmed.match(/^BOULE \d+ -/)) {
            if (currentBoule) {
                boules.push(currentBoule);
            }
            // Extract position from "BOULE 1 - [Position]:"
            const posMatch = trimmed.match(/BOULE \d+ - (.+?):/);
            currentBoule = {
                position: posMatch ? posMatch[1] : 'Position inconnue',
                distance: '',
                features: ''
            };
        }
        // Extract distance
        else if (trimmed.startsWith('- Distance:') && currentBoule) {
            currentBoule.distance = trimmed.replace('- Distance:', '').trim();
        }
        // Extract features
        else if (trimmed.startsWith('- Notable features:') && currentBoule) {
            currentBoule.features = trimmed.replace('- Notable features:', '').trim();
        }
    });
    
    // Add last boule
    if (currentBoule) {
        boules.push(currentBoule);
    }
    
    // Build clean user-facing results with visual diagram
    let formattedHTML = '';
    
    // Winner announcement
    if (winner) {
        formattedHTML += `<div class="winner">🏆 ${winner}</div>`;
    }
    
    // Visual position diagram
    if (boules.length > 0) {
        formattedHTML += `<div class="boules-diagram">`;
        formattedHTML += `<h3>${currentLanguage === 'fr' ? '📍 Positions des boules' : '📍 Boule positions'}:</h3>`;
        
        boules.forEach((boule, index) => {
            const isWinner = winner.toLowerCase().includes(boule.position.toLowerCase());
            const bouleClass = isWinner ? 'boule-item winner-boule' : 'boule-item';
            
            formattedHTML += `
                <div class="${bouleClass}">
                    <div class="boule-position">
                        ${isWinner ? '🥇 ' : ''}
                        <strong>${boule.position}</strong>
                    </div>
                    <div class="boule-distance">
                        ${currentLanguage === 'fr' ? 'Distance' : 'Distance'}: <strong>${boule.distance}</strong>
                    </div>
                    ${boule.features ? `<div class="boule-features">${boule.features}</div>` : ''}
                </div>
            `;
        });
        
        formattedHTML += `</div>`;
    }
    
    // Margin and confidence
    if (margin) {
        formattedHTML += `<div class="result-info"><strong>${t('marginLabel')}:</strong> ${margin}</div>`;
    }
    
    if (confidence) {
        const confidenceClass = confidence.toLowerCase().includes('high') ? 'confidence-high' : 
                               confidence.toLowerCase().includes('low') ? 'confidence-low' : 'confidence-medium';
        formattedHTML += `<div class="result-info ${confidenceClass}"><strong>${t('confidenceLabel')}:</strong> ${confidence}</div>`;
    }
    
    // Recommendation
    if (recommendation) {
        formattedHTML += `<div class="recommendation">💡 ${recommendation}</div>`;
    }
    
    // Technical details (collapsed by default)
    formattedHTML += `
        <details class="technical-details">
            <summary>${t('technicalDetailsLabel')}</summary>
            <pre>${analysis}</pre>
        </details>
    `;
    
    resultsContent.innerHTML = formattedHTML;
    resultsSection.classList.remove('hidden');
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
