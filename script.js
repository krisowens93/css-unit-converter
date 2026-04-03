// Theme Toggle
const toggleBtn = document.getElementById('theme-toggle');

toggleBtn.addEventListener('click', function() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
        html.setAttribute('data-theme', 'dark');
        toggleBtn.textContent = 'Light Mode';
        toggleBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
        html.setAttribute('data-theme', 'light');
        toggleBtn.textContent = 'Dark Mode';
        toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
});

// Viewport Size Detection
window.addEventListener('load', function() {
    document.getElementById('viewport-width').value = window.innerWidth;
    document.getElementById('viewport-height').value = window.innerHeight;
});

// Get Unit Conversion Functions
function getUnits(rootFontSize, viewportWidth, viewportHeight) {
    return {
        px: { toPx: value => value, fromPx: value => value },
        rem: { toPx: value => value * rootFontSize, fromPx: value => value / rootFontSize },
        pt: { toPx: value => value * (96 / 72), fromPx: value => value * (72 / 96) },
        em: { toPx: value => value * rootFontSize, fromPx: value => value / rootFontSize },
        cm: { toPx: value => value * (96 / 2.54), fromPx: value => value * (2.54 / 96) },
        mm: { toPx: value => value * (96 / 25.4), fromPx: value => value * (25.4 / 96) },
        in: { toPx: value => value * 96, fromPx: value => value / 96 },
        vw: { toPx: value => value * (viewportWidth / 100), fromPx: value => (value / viewportWidth) * 100 },
        vh: { toPx: value => value * (viewportHeight / 100), fromPx: value => (value / viewportHeight) * 100 },
    };
}

// Main Conversion Logic
function convert(value, fromUnit, rootFontSize, viewportWidth, viewportHeight) {
    const units = getUnits(rootFontSize, viewportWidth, viewportHeight);
    const valueInPx = units[fromUnit].toPx(value);
    const results = {};

    for (const unit in units) {
        if (unit !== fromUnit) {
            results[unit] = units[unit].fromPx(valueInPx);
        }
    }
    return results;
}

// Run Conversion
function runConversion() {
    const valueInput = parseFloat(document.getElementById('value-input').value);
    const fromUnit = document.getElementById('unit-select').value;
    const rootFontSize = parseFloat(document.getElementById('root-font-size').value);
    const viewportWidth = parseFloat(document.getElementById('viewport-width').value);
    const viewportHeight = parseFloat(document.getElementById('viewport-height').value);

    // Validate Input is empty, NaN, or negative
    if (isNaN(valueInput)) {
        document.getElementById('result').innerHTML = '<p>Please enter a value.</p>';
        return;
    }

    if (valueInput < 0) {
        document.getElementById('result').innerHTML = '<p>Please enter a valid positive number.</p>';
        return;
    }

    const conversionResults = convert(valueInput, fromUnit, rootFontSize, viewportWidth, viewportHeight);

    let cardsHTML = '';

    for (const unit in conversionResults) {
        cardsHTML += `<div class="card">
            <h3>${unit}</h3>
            <p>${conversionResults[unit].toFixed(4)}</p>
        </div>`;
    }
    document.getElementById('result').innerHTML = cardsHTML;
}

// Event Listeners
document.getElementById('value-input').addEventListener('input', runConversion);
document.getElementById('unit-select').addEventListener('change', runConversion);
document.getElementById('root-font-size').addEventListener('input', runConversion);
document.getElementById('viewport-width').addEventListener('input', runConversion);
document.getElementById('viewport-height').addEventListener('input', runConversion);