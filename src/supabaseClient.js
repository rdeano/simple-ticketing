// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// Replace these with your actual Supabase credentials
const supabaseUrl = 'https://oyktsqoqqruvesihltux.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95a3RzcW9xcXJ1dmVzaWhsdHV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwMjE3NzIsImV4cCI6MjA2OTU5Nzc3Mn0.LCaDj-j1YuhxhZjWP-VG6x-DBHKhW9VrKT_2cqjndCo'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
