import bcrypt from 'bcryptjs';
import { Pool } from 'pg';
import { loadEnv, pgOptions } from './env';

loadEnv();

/** Creates (or resets) an administrator from ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD. */
async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const name = process.env.ADMIN_NAME?.trim() || 'Administrator';
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (!email || password.length < 12) throw new Error('Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters.');
  const pool = new Pool(pgOptions());
  const hash = await bcrypt.hash(password, 12);
  await pool.query(
    `insert into yarn.users (email, name, password_hash, role) values ($1, $2, $3, 'ADMIN')
     on conflict (email) do update set name = excluded.name, password_hash = excluded.password_hash, role = 'ADMIN', active = true, updated_at = now()`,
    [email, name, hash],
  );
  await pool.end();
  console.log(`Administrator ready: ${email}`);
}
main().catch((e) => { console.error(e.message); process.exit(1); });
