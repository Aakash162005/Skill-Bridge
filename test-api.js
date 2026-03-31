const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../backend/.env") });

async function testApiKey() {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log("Checking API Key:", apiKey ? "Found" : "NOT FOUND");

    if (!apiKey) return;

    try {
        const genAI = new GoogleGenerativeAI(apiKey);

        // Try to list models (this might fail depending on API permissions, but let's try generate)
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello, are you working?");
        const response = await result.response;
        console.log("✅ API Key is WORKING!");
        console.log("Response:", response.text());
    } catch (error) {
        console.error("❌ API Key Error:", error.message);
        if (error.message.includes("403") || error.message.includes("API_KEY_INVALID")) {
            console.log("Verdict: The API Key is INVALID or has expired.");
        } else if (error.message.includes("model")) {
            console.log("Verdict: Model name might be incorrect for this key.");
        }
    }
}

testApiKey();
