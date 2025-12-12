import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_ANON_KEY;

console.log("🔧 Supabase Client Initialization");
console.log("✅ URL present:", !!supabaseUrl);
console.log("✅ Key present:", !!supabaseKey);

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Missing Supabase credentials in .env file!");
  throw new Error('Missing Supabase credentials');
}

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

// Test connection and setup ALs table
const setupALTable = async () => {
  try {
    console.log("🔄 Checking/Setting up ALs table...");
    
    // Check if als table exists, if not create it
    const { data: tables, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .eq('table_name', 'als');
    
    if (tablesError) {
      console.error("❌ Error checking tables:", tablesError);
    } else if (tables.length === 0) {
      console.log("📝 ALs table doesn't exist, creating...");
      
      // Create als table
      const { error: createError } = await supabase.rpc('create_als_table');
      
      if (createError) {
        console.error("❌ Error creating table:", createError);
        // Try direct SQL if RPC fails
        console.log("🔄 Trying alternative setup...");
      }
    } else {
      console.log("✅ ALs table exists");
      
      // Check table structure and add sample data if empty
      const { data: alCount, error: countError } = await supabase
        .from('als')
        .select('*', { count: 'exact', head: true });
      
      if (!countError && alCount.length === 0) {
        console.log("📝 Adding sample AL data...");
        
        const sampleALs = [
          {
            name: 'John Smith',
            email: 'john.smith@company.com',
            phone: '+1 (555) 123-4567',
            region: 'North',
            department: 'Sales',
            performance_score: 92,
            target_achievement: 105,
            monthly_revenue: 75000,
            total_clients: 68,
            tenure_months: 24,
            notes: 'Top performer, consistently exceeds targets'
          },
          {
            name: 'Sarah Johnson',
            email: 'sarah.j@company.com',
            phone: '+1 (555) 987-6543',
            region: 'South',
            department: 'Marketing',
            performance_score: 88,
            target_achievement: 95,
            monthly_revenue: 62000,
            total_clients: 52,
            tenure_months: 18,
            notes: 'Strong team player, excellent client relationships'
          },
          {
            name: 'Michael Chen',
            email: 'm.chen@company.com',
            phone: '+1 (555) 456-7890',
            region: 'East',
            department: 'Operations',
            performance_score: 85,
            target_achievement: 92,
            monthly_revenue: 58000,
            total_clients: 45,
            tenure_months: 12,
            notes: 'Quick learner, shows great potential'
          },
          {
            name: 'Emily Rodriguez',
            email: 'e.rodriguez@company.com',
            phone: '+1 (555) 234-5678',
            region: 'West',
            department: 'Finance',
            performance_score: 78,
            target_achievement: 85,
            monthly_revenue: 52000,
            total_clients: 38,
            tenure_months: 9,
            notes: 'Needs improvement in client acquisition'
          },
          {
            name: 'David Kim',
            email: 'd.kim@company.com',
            phone: '+1 (555) 876-5432',
            region: 'Central',
            department: 'IT',
            performance_score: 95,
            target_achievement: 110,
            monthly_revenue: 81000,
            total_clients: 72,
            tenure_months: 36,
            notes: 'Exceptional technical skills and leadership'
          }
        ];
        
        const { error: insertError } = await supabase
          .from('als')
          .insert(sampleALs.map(al => ({
            ...al,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          })));
        
        if (insertError) {
          console.error("❌ Error inserting sample data:", insertError);
        } else {
          console.log("✅ Sample AL data inserted");
        }
      }
    }
    
  } catch (error) {
    console.error("💥 Setup error:", error);
  }
};

// Test connection
const testConnection = async () => {
  try {
    console.log("🔄 Testing Supabase connection...");
    
    const { data, error } = await supabase
      .from('als')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error("❌ Supabase connection error:", error.message);
      // Try to create table if it doesn't exist
      await setupALTable();
    } else {
      console.log("✅ Supabase connection successful!");
      console.log("📊 AL records in database:", data?.length || 0);
    }
    
  } catch (error) {
    console.error("💥 Connection test failed:", error);
  }
};

// Run initial setup
testConnection();

export default supabase;