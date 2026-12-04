import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://szexjebwtezgcalmsfap.supabase.co';
const supabaseKey = 'sb_publishable_LEN-QKV-efLbNmKBnushig_boiTwaOl';

export const supabase = createClient(supabaseUrl, supabaseKey);
