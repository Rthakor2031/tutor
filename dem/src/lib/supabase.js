// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js'

// Get environment variables with fallbacks
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Create supabase client only if both URL and key are available
let supabase = null
let supabaseAdmin = null

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
  
  // For server-side operations that need service role
  if (typeof process !== 'undefined' && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    supabaseAdmin = createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  }
} else {
  console.error('Supabase credentials missing:', {
    url: !supabaseUrl ? 'NEXT_PUBLIC_SUPABASE_URL missing' : 'ok',
    key: !supabaseAnonKey ? 'NEXT_PUBLIC_SUPABASE_ANON_KEY missing' : 'ok'
  })
  
  // Create dummy client to prevent runtime errors
  if (typeof window !== 'undefined') {
    supabase = createClient('https://placeholder.supabase.co', 'placeholder-key')
  }
}

export { supabase, supabaseAdmin }