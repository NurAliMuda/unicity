import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zhwyybbqrqxbyvclndav.supabase.co";

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpod3l5YmJxcnF4Ynl2Y2xuZGF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2NTA1NzAsImV4cCI6MjA5NTIyNjU3MH0.iAJRXf5x45oYQNBrTlwOFs-gtwzTTjn9e-e4KjYaAoA";

export const supabase = createClient(supabaseUrl, supabaseKey);