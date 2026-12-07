// Minimal migration runner — applies every .sql file in this folder, in filename order.
// No down-migrations or state tracking table yet: at this project's size, migrations are
// additive and run once per environment by whoever deploys it. Revisit with a proper
// migration tool (node-pg-migrate, Prisma Migrate) if the schema starts changing often.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pool } from '../src/config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function run() {
  const files = readdirSync(__dirname)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  for (const file of files) {
    const sql = readFileSync(path.join(__dirname, file), 'utf8');
    console.log(`Applying ${file}...`);
    await pool.query(sql);
  }

  console.log('Migrations complete.');
  await pool.end();
}

run().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
