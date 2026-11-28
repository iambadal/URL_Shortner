import pool from "../config/postgres.js";

const analyticsColumns = `
    id AS "_id",
    url_id AS "urlId",
    user_id AS "userId",
    date,
    clicks
`;

export const listAnalyticsForUrl = async (urlId) => {
    const result = await pool.query(
        `SELECT ${analyticsColumns}
         FROM daily_analytics
         WHERE url_id = $1
         ORDER BY date ASC`,
        [urlId]
    );
    return result.rows;
};
