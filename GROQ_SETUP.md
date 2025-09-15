# Groq API Setup Guide

Your AI chatbot now uses **Groq's free API** instead of Hugging Face, providing high-quality AI responses without requiring credit purchases.

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Your Free API Key
1. Visit: https://console.groq.com/
2. Click "Sign Up" (completely free, no credit card required)
3. Verify your email and log in
4. Go to "API Keys" section
5. Click "Create API Key"
6. Copy your API key (starts with `gsk_...`)

### Step 2: Update Your Environment
1. Open `backend/.env` file
2. Replace the placeholder:
   ```
   GROQ_API_KEY=your-actual-groq-api-key-here
   ```
3. Save the file

### Step 3: Restart Your Backend
```bash
cd backend
npm start
```

## ✅ What You Get

- **Free Tier**: 14,400 requests per day
- **Advanced Models**: 
  - Llama 3 8B (Meta's latest)
  - Mixtral 8x7B (Mistral AI)
  - Gemma 7B (Google)
- **Fast Responses**: Optimized for speed
- **No Credit Card**: Completely free to start

## 🧪 Test Your Setup

Run the test script to verify everything works:
```bash
cd backend
node test-groq.js
```

## 🔄 Fallback System

Even without an API key, your chatbot provides intelligent responses. With the API key, you get:
- More natural conversations
- Better context understanding
- Varied response styles
- Advanced reasoning capabilities

## 🆘 Troubleshooting

- **API Key Issues**: Make sure there are no extra spaces in your .env file
- **Rate Limits**: Free tier has generous limits, upgrade if needed
- **Model Errors**: The system automatically tries different models

Your chatbot is ready to use with or without the API key!
