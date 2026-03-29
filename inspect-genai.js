import { GoogleGenAI } from '@google/genai';
console.log('Module loaded');
const c = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'test' });
console.log('client type', typeof c);
console.log('proto', Object.getOwnPropertyNames(Object.getPrototypeOf(c)));
console.log('has models', !!c.models);
console.log('has text', !!c.text);
console.log('client', c);
