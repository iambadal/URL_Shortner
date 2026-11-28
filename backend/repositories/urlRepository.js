import pool from "../config/postgres.js";
import { createId } from "../utils/ids.js";

const urlColumns = `
    id AS "_id",
    user_id AS "userId",
    actual_url AS "actualUrl",
    short_code AS "shortCode",
    total_click AS "totalClick",
    is_active AS "isActive",
    created_at AS "createdAt",
    expired_at AS "expiredAt"
`;

const urlListColumns = `
    id AS "_id",
    actual_url AS "actualUrl",
    short_code AS "shortCode",
    total_click AS "totalClick",
    is_active AS "isActive",
    created_at AS "createdAt",
    expired_at AS "expiredAt"
`;

export const createUrl = async ({ id, userId, actualUrl, shortCode }) => {
    const result = await pool.query(
        `INSERT INTO urls (id, user_id, actual_url, short_code)
         VALUES ($1, $2, $3, $4)
         RETURNING ${urlColumns}`,
        [id, userId, actualUrl, shortCode]
    );
    return result.rows[0];
};

export const findUrlByCode = async (shortCode) => {
    const result = await pool.query(
        `SELECT ${urlColumns} FROM urls WHERE short_code = $1`,
        [shortCode]
    );
    return result.rows[0] || null;
};

export const listUrlsForUser = async (userId) => {
    const result = await pool.query(
        `SELECT ${urlListColumns}
         FROM urls
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    );
    return result.rows;
};

export const findUrlForUser = async (id, userId) => {
    const result = await pool.query(
        `SELECT ${urlColumns}
         FROM urls
         WHERE id = $1 AND user_id = $2`,
        [id, userId]
    );
    return result.rows[0] || null;
};

export const deleteUrlForUser = async (id, userId) => {
    const result = await pool.query(
        "DELETE FROM urls WHERE id = $1 AND user_id = $2",
        [id, userId]
    );
    return result.rowCount > 0;
};

export const recordUrlClick = async ({ urlId, userId }) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");
        await client.query(
            "UPDATE urls SET total_click = total_click + 1 WHERE id = $1",
            [urlId]
        );
        await client.query(
            `INSERT INTO daily_analytics (id, url_id, user_id, date, clicks)
             VALUES ($1, $2, $3, (NOW() AT TIME ZONE 'UTC')::date, 1)
             ON CONFLICT (url_id, date)
             DO UPDATE SET clicks = daily_analytics.clicks + 1`,
            [createId(), urlId, userId]
        );
        await client.query("COMMIT");
    } catch (error) {
        try {
            await client.query("ROLLBACK");
        } catch (rollbackError) {
            console.error("Failed to roll back click tracking transaction:", rollbackError);
        }
        throw error;
    } finally {
        client.release();
    }
};
