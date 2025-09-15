import { createClient } from '@supabase/supabase-js'
import { config } from '../config'

const supabaseUrl = config.SUPABASE_URL
const supabaseKey = config.SUPABASE_ANON_KEY

// Create a mock client if environment variables are not properly configured
let supabase;
if (!supabaseUrl || supabaseUrl === 'https://placeholder.supabase.co' || !supabaseKey || supabaseKey === 'placeholder-key') {
  console.warn('Supabase environment variables not configured. Using mock client.');
  // Create a minimal mock client to prevent crashes
  supabase = {
    auth: {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      getUser: () => Promise.resolve({ data: { user: null }, error: null }),
      signUp: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
      signInWithPassword: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
      signOut: () => Promise.resolve({ error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
    },
    from: () => ({
      insert: () => ({ select: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }) }),
      select: () => ({ eq: () => ({ order: () => ({ limit: () => Promise.resolve({ data: [], error: null }) }) }) }),
      update: () => ({ eq: () => ({ select: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }) }) }),
      delete: () => ({ eq: () => Promise.resolve({ error: null }) })
    })
  };
} else {
  supabase = createClient(supabaseUrl, supabaseKey);
}

export { supabase }

// Database helper functions
export const supabaseHelpers = {
  // Auth helpers
  async signUp(email, password, userData = {}) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    })
    return { data, error }
  },

  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    return { data, error }
  },

  async signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    return { user, error }
  },

  async updateProfile(userId, updates) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
    return { data, error }
  },

  // Chat helpers
  async saveMessage(userId, message, response, messageType = 'chat') {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert([
        {
          user_id: userId,
          message,
          response,
          message_type: messageType,
          created_at: new Date().toISOString()
        }
      ])
      .select()
    return { data, error }
  },

  async getChatHistory(userId, limit = 50) {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)
    return { data, error }
  },

  async clearChatHistory(userId) {
    const { error } = await supabase
      .from('chat_messages')
      .delete()
      .eq('user_id', userId)
    return { error }
  },

  async getChatStats(userId) {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('id, created_at')
      .eq('user_id', userId)
    
    if (error) return { data: null, error }
    
    const stats = {
      totalMessages: data.length,
      todayMessages: data.filter(msg => {
        const today = new Date().toDateString()
        const msgDate = new Date(msg.created_at).toDateString()
        return today === msgDate
      }).length
    }
    
    return { data: stats, error: null }
  }
}
