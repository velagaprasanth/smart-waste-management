// Simple test to check Gemini API connectivity
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyCcmslnlCVn8mae8rBf8siEzmEcCnbvsEQ';

async function testGemini() {
  try {
    console.log('Testing Gemini API...');
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // First, list available models
    console.log('Listing available models...');
    try {
      const models = await genAI.listModels();
      console.log('Available models:', models.map(m => m.name));
    } catch (listError) {
      console.log('Could not list models:', listError.message);
    }
    
    // Try different model names
    const modelNames = ['gemini-pro', 'models/gemini-pro', 'gemini-1.5-flash', 'models/gemini-1.5-flash'];
    
    for (const modelName of modelNames) {
      try {
        console.log(`Trying model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        
        const prompt = "Hello, can you tell me about recycling?";
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        console.log(`✅ Success with ${modelName}:`, text.substring(0, 100) + '...');
        return; // Exit on first success
      } catch (error) {
        console.log(`❌ Failed with ${modelName}:`, error.message);
      }
    }
    
  } catch (error) {
    console.error('❌ Overall Error:', error);
  }
}

testGemini();