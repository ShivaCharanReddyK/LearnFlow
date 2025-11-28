const fs = require('fs');
const path = require('path');

function checkEnv() {
    console.log('Checking .env.local for GOOGLE_GENAI_API_KEY...');
    const envPath = path.join(process.cwd(), '.env.local');

    if (!fs.existsSync(envPath)) {
        console.log('❌ .env.local file NOT found.');
        return;
    }

    try {
        const content = fs.readFileSync(envPath, 'utf8');
        const lines = content.split('\n');
        let found = false;
        let hasValue = false;

        for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith('GOOGLE_GENAI_API_KEY=')) {
                found = true;
                const value = trimmed.split('=')[1];
                if (value && value.trim().length > 0) {
                    hasValue = true;
                }
                break;
            }
        }

        if (found) {
            if (hasValue) {
                console.log('✅ GOOGLE_GENAI_API_KEY is present and has a value.');
            } else {
                console.log('⚠️ GOOGLE_GENAI_API_KEY is present but appears EMPTY.');
            }
        } else {
            console.log('❌ GOOGLE_GENAI_API_KEY is MISSING from .env.local.');
        }
    } catch (err) {
        console.error('Error reading .env.local:', err);
    }
}

checkEnv();
