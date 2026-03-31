import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

async function listModels() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return;

    try {
        // Note: listModels is not directly on genAI in some versions.
        // We can use a different method to test or catch the full error.
        console.log("Testing Key:", key.substring(0, 5) + "...");

        const genAI = new GoogleGenerativeAI(key);
        // In newer SDKs, listModels is available.
        // But let's try a simpler one: get an embedding.
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Test");
        console.log("✅ GEMINI 1.5 FLASH IS OK!");
    } catch (e: any) {
        console.error("❌ ERROR OBJECT:", JSON.stringify(e, Object.getOwnPropertyNames(e)));
    }
}

listModels();
