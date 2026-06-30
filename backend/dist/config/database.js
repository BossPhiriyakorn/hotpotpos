import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();
const connectionTimeoutMillis = parseInt(process.env.DB_CONNECTION_TIMEOUT_MS || '10000', 10);
const pool = new Pool({
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'hotpot_kiosk_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    ssl: process.env.DB_SSL === 'true' ? {
        rejectUnauthorized: false
    } : false,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis,
    keepAlive: true,
});
pool.on('error', (err) => {
    console.error('❌ Database pool error:', err.message);
});
async function testDatabaseConnection(attempt = 1, maxAttempts = 3) {
    try {
        const res = await pool.query('SELECT NOW()');
        console.log('✅ Database test successful:', res.rows[0].now);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (attempt < maxAttempts) {
            console.warn(`⚠️ Database test attempt ${attempt}/${maxAttempts} failed (${message}) — retrying...`);
            await new Promise((r) => setTimeout(r, 1500));
            return testDatabaseConnection(attempt + 1, maxAttempts);
        }
        console.error('❌ Database test failed:', message);
        console.error(`   Check: PostgreSQL running, DB_HOST=${process.env.DB_HOST || '127.0.0.1'}, ` +
            `DB_NAME=${process.env.DB_NAME}, DB_USER=${process.env.DB_USER}`);
    }
}
void testDatabaseConnection();
export default pool;
//# sourceMappingURL=database.js.map