import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pcmcxvzxnjhqpxurqtjt.supabase.co";
const supabaseAnonKey =
  "sb_publishable_VEVuzLdJBSUVhQz-vjiQ4A_QLjSxuQ8";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
