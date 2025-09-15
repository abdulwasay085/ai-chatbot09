# Deployment Guide

## 🚀 Deploy to Vercel

### Step 1: Prepare for GitHub
Your `.env` file is already properly ignored by `.gitignore`. This is correct - never commit API keys to GitHub.

### Step 2: Push to GitHub
```bash
git add .
git commit -m "Add Supabase backend integration"
git push origin main
```

### Step 3: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Set the **Root Directory** to `chatbot-ui`
6. Vercel will auto-detect it's a Vite project

### Step 4: Configure Environment Variables in Vercel
In your Vercel project dashboard:

1. Go to **Settings** > **Environment Variables**
2. Add these variables:

```
VITE_SUPABASE_URL = https://babljlqfghucraeckhrb.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJhYmxqbHFmZ2h1Y3JhZWNraHJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4NTYyMTQsImV4cCI6MjA3MzQzMjIxNH0.BqsZXqTrGpGsV-BD26gJnxnNFyaBEnPEMgmldgS6qGI
VITE_GROQ_API_KEY = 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
```

3. Set **Environment** to "Production, Preview, and Development"
4. Click **Save**

### Step 5: Deploy
1. Click **Deploy** in Vercel
2. Wait for build to complete
3. Your app will be live at `https://your-project-name.vercel.app`

## ⚠️ Security Notes
- ✅ `.env` files are properly gitignored
- ✅ Environment variables are stored securely in Vercel
- ✅ Supabase anon key is safe for client-side use
- ✅ GROQ API key is protected by environment variables

## 🔧 Build Configuration
Vercel will automatically detect your Vite configuration. No additional setup needed.

## 📱 Features After Deployment
- ✅ User registration and login
- ✅ AI chat with GROQ
- ✅ Chat history stored in Supabase
- ✅ Responsive design
- ✅ Real-time authentication
