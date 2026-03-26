// scripts/test-db-schema.js
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase environment variables');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
    console.log('Checking database for code_duels table...');
    
    // Attempt to select from the table
    const { data, error } = await supabase
        .from('code_duels')
        .select('*')
        .limit(1);

    if (error) {
        if (error.code === 'PGRST116' || error.message.includes('not found')) {
            console.error('\n❌ TABLE MISSING: public.code_duels does not exist in the database.');
        } else {
            console.error('\n❌ QUERY ERROR:', error.message);
        }
    } else {
        console.log('\n✅ TABLE EXISTS: public.code_duels is found.');
    }

    // Also check daily_challenge_pool
    const { count, error: poolError } = await supabase
        .from('daily_challenge_pool')
        .select('*', { count: 'exact', head: true });

    if (poolError) {
        console.error('❌ POOL MISSING: public.daily_challenge_pool does not exist.');
    } else {
        console.log(`✅ POOL EXISTS: Found ${count} problems in daily_challenge_pool.`);
    }
}

checkSchema();
