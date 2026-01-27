const fs = require('fs');
const path = require('path');
const envPath = path.join(__dirname, '.env.local');

try {
    const apiKey = fs.readFileSync(envPath, 'utf8').match(/GEMINI_API_KEY=(.+)/)[1].trim();
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    fetch(url).then(res => res.json()).then(data => {
        if (data.models) {
            console.log("VALID_MODELS_START");
            data.models.forEach(m => {
                if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')) {
                    console.log(m.name.replace('models/', ''));
                }
            });
            console.log("VALID_MODELS_END");
        }
    });
} catch (e) { console.log("ERR"); }
