import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
dotenv.config();

/**
 * 🛠 AI API VERIFICATION SCRIPT 🛠
 * This script tests the configured API keys for both Google and OpenRouter.
 */

async function verifyOpenRouter() {
    console.log('\n--- 🌐 OPENROUTER VERIFICATION ---');
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
        console.error('❌ OPENROUTER_API_KEY is missing from .env');
        return;
    }

    console.log(`Testing Key Prefix: ${apiKey.substring(0, 8)}...`);

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'google/gemini-2.0-flash-exp:free',
                messages: [{ role: 'user', content: 'What is 2+2?' }]
            })
        });

        if (!response.ok) {
            const err = await response.text();
            console.error(`❌ OPENROUTER ERROR [${response.status}]:`, err);
        } else {
            const data = await response.json();
            console.log('✅ OPENROUTER SUCCESS!');
            console.log('AI Response:', data.choices[0].message.content);
        }
    } catch (e) {
        console.error('❌ OPENROUTER CRITICAL ERROR:', e.message);
    }
}

verifyOpenRouter();
