import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Create actual client or mock
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Mock database service for client-side sandbox
export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  created_at?: string;
}

export async function submitContact(data: ContactSubmission) {
  if (isSupabaseConfigured && supabase) {
    const { data: result, error } = await supabase
      .from('contacts')
      .insert([data])
      .select();

    if (error) throw error;
    return result;
  } else {
    // Local mock behavior
    console.log('%c[Local Mock DB] Saving contact submission:', 'color: #0057BD; font-weight: bold;', data);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Save in session/local storage for demo persistence
    try {
      const submissions = JSON.parse(localStorage.getItem('portfolio_submissions') || '[]');
      const newSubmission = {
        ...data,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
      };
      submissions.push(newSubmission);
      localStorage.setItem('portfolio_submissions', JSON.stringify(submissions));
      return [newSubmission];
    } catch (e) {
      console.warn('Storage not available:', e);
      return [{ ...data, id: 'temp-id', created_at: new Date().toISOString() }];
    }
  }
}
