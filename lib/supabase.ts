import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
export interface Feedback {
  id: number
  student_id: string
  meal_type: string
  rating: number
  feedback_text: string
  created_at: string
}

export interface Issue {
  id: number
  student_id: string
  issue_type: string
  priority: string
  description: string
  status: string
  created_at: string
  resolved_at?: string
}
