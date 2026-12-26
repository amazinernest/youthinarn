import fs from 'node:fs';
import { Pool } from 'pg';
import { loadEnv, pgOptions } from './env';

loadEnv();

/** Applies db/schema.sql and, with --seed, db/seed.sql. Run once against an empty database. */
async function main() {
  const pool = new Pool(pgOptions());
  await pool.query(fs.readFileSync('db/schema.sql', 'utf8'));
  if (process.argv.includes('--seed')) await pool.query(fs.readFileSync('db/seed.sql', 'utf8'));
  await pool.end();
  console.log('Database ready.');
}
main().catch((e) => { console.error(e.message); process.exit(1); });
