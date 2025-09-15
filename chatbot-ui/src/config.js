export const config = {
  // Supabase Configuration
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co',
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key',
  
  // GROQ API Configuration
  GROQ_API_KEY: import.meta.env.VITE_GROQ_API_KEY || '',
  
  // App Configuration
  APP_NAME: 'AI Chatbot',
  VERSION: '1.0.0'
};
