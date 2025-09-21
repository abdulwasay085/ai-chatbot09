import { supabase, supabaseHelpers } from '../lib/supabase';
import { config } from '../config';

class ApiClient {
  constructor() {
    this.groqApiKey = config.GROQ_API_KEY;
  }

  // Get current user session
  async getCurrentSession() {
    const { data: { session }, error } = await supabase.auth.getSession();
    return { session, error };
  }

  // Get current user
  async getCurrentUser() {
    return await supabaseHelpers.getCurrentUser();
  }

  // Make GROQ API request for chat
  async makeGroqRequest(message) {
    if (!this.groqApiKey) {
      console.error('GROQ API key not configured');
      throw new Error('GROQ API key not configured. Please check your environment variables.');
    }

    console.log('Making GROQ API request with key:', this.groqApiKey.substring(0, 10) + '...');

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.groqApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful AI assistant. Provide detailed, comprehensive, and well-structured responses. When explaining concepts, include examples and step-by-step reasoning where appropriate. Be thorough and informative.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 2048,
          temperature: 0.3,
          top_p: 0.9,
        }),
      });

      console.log('GROQ API response status:', response.status);

      if (!response.ok) {
        const errorData = await response.text();
        console.error('GROQ API error response:', errorData);
        throw new Error(`GROQ API error: ${response.status} - ${errorData}`);
      }

      const data = await response.json();
      console.log('GROQ API response data:', data);
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('Invalid response format from GROQ API');
      }

      return data.choices[0].message.content || 'Sorry, I could not generate a response.';
    } catch (error) {
      console.error('GROQ API request failed:', error);
      
      // More specific error messages
      if (error.message.includes('401')) {
        throw new Error('Invalid GROQ API key. Please check your API key.');
      } else if (error.message.includes('429')) {
        throw new Error('GROQ API rate limit exceeded. Please try again later.');
      } else if (error.message.includes('network')) {
        throw new Error('Network error. Please check your internet connection.');
      } else {
        throw new Error(`GROQ API error: ${error.message}`);
      }
    }
  }

  // Authentication methods using Supabase
  async register(userData) {
    try {
      const { email, password, fullName } = userData;
      const { data, error } = await supabaseHelpers.signUp(email, password, {
        full_name: fullName
      });

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        data: {
          user: data.user,
          session: data.session
        },
        message: 'Registration successful! Please check your email to verify your account.'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async login(credentials) {
    try {
      const { email, password } = credentials;
      const { data, error } = await supabaseHelpers.signIn(email, password);

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        data: {
          user: data.user,
          session: data.session
        },
        message: 'Login successful!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async logout() {
    try {
      const { error } = await supabaseHelpers.signOut();
      
      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        message: 'Logout successful!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async getProfile() {
    try {
      const { user, error } = await this.getCurrentUser();
      
      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        data: { user }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async updateProfile(userData) {
    try {
      const { user } = await this.getCurrentUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      const { data, error } = await supabaseHelpers.updateProfile(user.id, userData);
      
      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        data: data[0],
        message: 'Profile updated successfully!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async verifyToken() {
    try {
      const { session, error } = await this.getCurrentSession();
      
      if (error || !session) {
        throw new Error('Invalid session');
      }

      return {
        success: true,
        data: { session }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Chat methods using Supabase + GROQ
  async sendMessage(message) {
    try {
      const { user } = await this.getCurrentUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      // Get AI response from GROQ
      const aiResponse = await this.makeGroqRequest(message);

      // Save the conversation to Supabase
      const { data, error } = await supabaseHelpers.saveMessage(
        user.id, 
        message, 
        aiResponse
      );

      if (error) {
        console.error('Failed to save message:', error);
        // Still return the AI response even if saving fails
      }

      return {
        success: true,
        data: {
          message,
          response: aiResponse,
          timestamp: new Date().toISOString()
        }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async getChatHistory() {
    try {
      const { user } = await this.getCurrentUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      const { data, error } = await supabaseHelpers.getChatHistory(user.id);
      
      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        data: data || []
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async clearChatHistory() {
    try {
      const { user } = await this.getCurrentUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      const { error } = await supabaseHelpers.clearChatHistory(user.id);
      
      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        message: 'Chat history cleared successfully!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  async getChatStats() {
    try {
      const { user } = await this.getCurrentUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      const { data, error } = await supabaseHelpers.getChatStats(user.id);
      
      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        data
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Health check - simplified for Supabase
  async healthCheck() {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('count', { count: 'exact', head: true });
      
      if (error) {
        throw new Error('Database connection failed');
      }

      return {
        success: true,
        message: 'Service is healthy',
        data: {
          database: 'connected',
          timestamp: new Date().toISOString()
        }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }
}

// Create and export a singleton instance
const apiClient = new ApiClient();
export default apiClient;
