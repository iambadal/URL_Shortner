import "dotenv/config";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import pool from "../config/postgres.js";

const migrationsDirectory = fileURLToPath(
    new URL("../migrations/", import.meta.url)
);

const runMigrations = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            filename TEXT PRIMARY KEY,
            applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
    `);

    const filenames = (await readdir(migrationsDirectory))
        .filter((filename) => filename.endsWith(".sql"))
        .sort();
    const client = await pool.connect();
    let lockAcquired = false;

    try {
        await client.query("SELECT pg_advisory_lock($1)", [88120411]);
        lockAcquired = true;

        for (const filename of filenames) {
            await client.query("BEGIN");
            try {
                const existing = await client.query(
                    "SELECT 1 FROM schema_migrations WHERE filename = $1",
                    [filename]
                );

                if (existing.rowCount > 0) {
                    await client.query("COMMIT");
                    console.log(`Already applied ${filename}`);
                    continue;
                }

                const migration = await readFile(
                    new URL(`../migrations/${filename}`, import.meta.url),
                    "utf8"
                );
                await client.query(migration);
                await client.query(
                    "INSERT INTO schema_migrations (filename) VALUES ($1)",
                    [filename]
                );
                await client.query("COMMIT");
                console.log(`Applied ${filename}`);
            } catch (error) {
                await client.query("ROLLBACK");
                throw error;
            }
        }
    } finally {
        if (lockAcquired) {
            await client.query("SELECT pg_advisory_unlock($1)", [88120411]);
        }
        client.release();
    }
};

try {
    await runMigrations();
} catch (error) {
    console.error("Database migration failed:", error);
    process.exitCode = 1;
} finally {
    await pool.end();
}
