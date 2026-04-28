import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ximoyyxueudsalvzhcjt.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhpbW95eXh1ZXVkc2FsdnpoY2p0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcyMjQ3MjUsImV4cCI6MjA5MjgwMDcyNX0.IxQAkqs4araROQivjrFZ4xPjw4ahJQHyN1skAojEOd4";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase };
