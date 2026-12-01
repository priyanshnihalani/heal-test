// Database & environment configuration check (deliberate config/infra failure scenario)
function checkDatabaseConfig() {
  const dbUrl = process.env.DATABASE_URL || 'postgres://user:pass@127.0.0.1:5432/db';
  if (!dbUrl) {
    console.error('Environment variable DATABASE_URL is not defined');
    console.error('connect ECONNREFUSED 127.0.0.1:5432');
    process.exit(1);
  }
}

checkDatabaseConfig();
console.log('Database configuration OK!');
