# 🚀 Quick Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- OpenAI API key

## Setup Steps

### 1. Backend Setup
```bash
cd backend
npm install
```

**Important**: Create a `.env` file in the backend directory with your OpenAI API key:
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d
OPENAI_API_KEY=your-openai-api-key-here
OPENAI_MODEL=gpt-3.5-turbo
OPENAI_MAX_TOKENS=1000
OPENAI_TEMPERATURE=0.7
```

Start backend:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd chatbot-ui
npm install
```

Start frontend:
```bash
npm run dev
```

### 3. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

## 🔑 Getting OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Create a new API key
4. Copy the key and add it to your backend `.env` file

## ✅ Test the Application

1. Open http://localhost:5173
2. Sign up for a new account
3. Start chatting with the AI assistant!

## 🛠️ Troubleshooting

- **Backend not starting**: Check if port 5000 is available
- **Frontend not connecting**: Verify backend is running on port 5000
- **OpenAI errors**: Check your API key and billing status
- **CORS errors**: Ensure FRONTEND_URL is set correctly in backend .env

## 📱 Features

- ✅ User authentication (login/signup)
- ✅ Real-time AI chat with OpenAI
- ✅ Responsive design (mobile/desktop)
- ✅ Chat history persistence
- ✅ Modern UI with animations
- ✅ Error handling and validation
