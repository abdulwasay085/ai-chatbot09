# AI Chatbot - Full Stack Application

A modern, responsive AI chatbot application built with React frontend and Node.js backend, integrated with OpenAI's GPT API.

## 🚀 Features

### Frontend (React + Vite)
- **Modern UI**: Clean, responsive design with beautiful gradients and animations
- **Authentication**: Complete login/signup system with JWT tokens
- **Real-time Chat**: Interactive chat interface with typing indicators
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop

## Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **CSS3** - Modern styling with animations

### Backend
- **Supabase** - Backend-as-a-Service
- **PostgreSQL** - Database (managed by Supabase)
- **Row Level Security** - Data protection
- **Real-time subscriptions** - Live updates

### AI Integration
- **GROQ API** - Fast AI inference
- **Llama 3 8B** - Large language model

## Project Structure

```
AI Bot/
├── chatbot-ui/            # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts (Auth)
│   │   ├── lib/           # Supabase client
│   │   ├── pages/         # Page components
│   │   ├── utils/         # API utilities
│   │   └── styles/        # CSS files
│   └── package.json
├── SUPABASE_SETUP.md      # Database setup guide
├── GROQ_SETUP.md          # GROQ API setup guide
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account
- GROQ API key

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "AI Bot"
```

### 2. Supabase Setup
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be ready
4. Go to Settings > API to get your credentials
5. Run the SQL from `SUPABASE_SETUP.md` in the SQL Editor

### 3. Frontend Setup
```bash
cd chatbot-ui
npm install
```

Create a `.env` file in the chatbot-ui directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GROQ_API_KEY=your_groq_api_key
```

### 4. Get GROQ API Key
1. Visit [GROQ Console](https://console.groq.com/)
2. Sign up/Login
3. Create a new API key
4. Add it to your `.env` file

### 5. Run the Application
```bash
cd chatbot-ui
npm run dev
```

The application will be available at: http://localhost:5173

## Database Schema

The application uses the following Supabase tables:

### profiles
- `id` (UUID, Primary Key) - References auth.users
- `email` (TEXT) - User email
- `full_name` (TEXT) - User's full name
- `avatar_url` (TEXT) - Profile picture URL
- `created_at` (TIMESTAMP) - Account creation time
- `updated_at` (TIMESTAMP) - Last profile update

### chat_messages
- `id` (UUID, Primary Key) - Message ID
- `user_id` (UUID, Foreign Key) - References auth.users
- `message` (TEXT) - User's message
- `response` (TEXT) - AI's response
- `message_type` (TEXT) - Type of message (default: 'chat')
- `created_at` (TIMESTAMP) - Message timestamp

## Authentication Flow

1. **Sign Up**: Users register with email/password
2. **Email Verification**: Supabase sends confirmation email (optional)
3. **Sign In**: Users login with credentials
4. **Session Management**: Automatic session handling
5. **Row Level Security**: Users can only access their own data

## API Integration

### Supabase Features Used
- **Auth**: User registration, login, session management
- **Database**: PostgreSQL with real-time capabilities
- **Row Level Security**: Automatic data protection
- **Real-time**: Live updates for chat messages (optional)

### GROQ AI Integration
- **Model**: Llama 3 8B (fast inference)
- **Endpoint**: OpenAI-compatible API
- **Features**: System prompts, temperature control, token limits

## Environment Variables

### Frontend (.env)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_GROQ_API_KEY=your_groq_api_key_here
```

## Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder
3. Set environment variables in deployment platform
4. No backend deployment needed - Supabase handles everything!

### Recommended: Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from chatbot-ui directory
cd chatbot-ui
vercel

# Set environment variables in Vercel dashboard
```

## Features in Detail

### Authentication System
- Email/password registration and login
- Automatic session management with Supabase
- Secure user data with Row Level Security
- Profile management and updates
- Password reset functionality (built into Supabase)

### AI Chat System
- Integration with GROQ API for fast responses
- Message history stored in Supabase
- Real-time chat interface
- User-specific chat history
- Chat statistics and analytics

### Database Benefits
- **No server management** - Supabase handles everything
- **Automatic scaling** - Scales with your usage
- **Real-time capabilities** - Live updates if needed
- **Built-in security** - Row Level Security by default
- **Backup and recovery** - Automatic backups

## Troubleshooting

### Common Issues

**Supabase Connection:**
- Verify SUPABASE_URL and SUPABASE_ANON_KEY
- Check if database tables are created
- Ensure Row Level Security policies are set up

**Authentication Issues:**
- Check if email confirmation is required
- Verify user registration in Supabase dashboard
- Ensure auth policies are correctly configured

**GROQ API Issues:**
- Verify API key is valid and active
- Check rate limits and usage quotas
- Ensure proper error handling for API failures

**Environment Variables:**
- All variables must start with `VITE_` for Vite
- Restart development server after changing .env
- Check browser console for configuration errors

## Migration from Express Backend

This project has been migrated from a Node.js/Express backend to Supabase for better reliability, scalability, and easier deployment. Benefits include:

- **No server maintenance** - Supabase handles infrastructure
- **Better error handling** - Built-in retry logic and error recovery
- **Automatic scaling** - Handles traffic spikes automatically
- **Real-time features** - Built-in WebSocket support
- **Security** - Row Level Security and built-in auth
- **Cost effective** - Pay only for what you use

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with your own Supabase project
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support:
- Check the troubleshooting section
- Review Supabase documentation
- Open an issue in the repository
- Check GROQ API documentation for AI-related issues
- Review the error logs
- Ensure all environment variables are set correctly
- Verify OpenAI API key is valid and has sufficient credits

## 🔄 Updates
- Real-time chat with OpenAI integration
- Persistent conversation history
- User authentication and management
- Modern, responsive UI
- Comprehensive error handling
- Mobile-optimized design
