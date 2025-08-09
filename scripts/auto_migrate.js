// scripts/auto_migrate.js
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error('DATABASE_URL not set');
    process.exit(1);
  }

  const sqlPath = path.join(__dirname, '..', 'migrations', '01_init.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');

  const pool = new Pool({ connectionString: url });
  const client = await pool.connect();

  try {
    console.log('Running migrations from', sqlPath);
    await client.query(sql); // multiple statements are fine
    console.log('Migrations OK');
  } catch (e) {
    console.error('Migration failed:', e.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

main();
