import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY

if (!supabaseUrl) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL')
}

if (!supabaseAnonKey) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY (or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY)')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Updated types for your GamingPlusMember table with committee info
export interface Member {
  Member_Id: number;
  Email?: string | null;
  En_First_Name: string;
  Ar_First_Name?: string | null;
  En_Last_Name?: string | null;
  Ar_Last_Name?: string | null;
  En_Role?: string | null;
  Ar_Role?: string | null;
  "Committee ID"?: number | null;
  Committee?: {
    "Committe Id": number;
    "Name"?: string; // Fixed: changed from "Committee Name" to "Name"
  } | null;
}
