import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export async function insertSimulatorLead(data: {
  amount: number;
  funding_type: string;
  sector?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}) {
  if (!supabase) return null;
  const { error } = await supabase.from('simulator_leads').insert(data);
  if (error) console.error('Supabase insert error:', error);
  return !error;
}

export async function insertNewsletterSubscriber(email: string) {
  if (!supabase) return null;
  const { error } = await supabase.from('newsletter_subscribers').insert({ email });
  if (error) console.error('Supabase insert error:', error);
  return !error;
}
