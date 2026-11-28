import pool from "../config/postgres.js";

const userColumns = `
    id AS "_id",
    name,
    email,
    plan,
    password,
    created_at AS "createdAt",
    updated_at AS "updatedAt"
`;

export const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT ${userColumns} FROM users WHERE email = $1`,
        [email.trim().toLowerCase()]
    );
    return result.rows[0] || null;
};

export const findUserById = async (id) => {
    const result = await pool.query(
        `SELECT ${userColumns} FROM users WHERE id = $1`,
        [id]
    );
    return result.rows[0] || null;
};

export const createUser = async ({ id, name, email, password }) => {
    const result = await pool.query(
        `INSERT INTO users (id, name, email, password)
         VALUES ($1, $2, $3, $4)
         RETURNING ${userColumns}`,
        [id, name.trim(), email.trim().toLowerCase(), password]
    );
    return result.rows[0];
};

export const updateUser = async (id, fields) => {
    const allowedFields = {
        name: "name",
        email: "email",
    };
    const entries = Object.entries(fields).filter(
        ([field, value]) => allowedFields[field] && value !== undefined
    );

    if (entries.length === 0) {
        return findUserById(id);
    }

    const values = entries.map(([field, value]) =>
        field === "email" ? value.trim().toLowerCase() : value.trim()
    );
    const assignments = entries.map(
        ([field], index) => `${allowedFields[field]} = $${index + 1}`
    );
    values.push(id);

    const result = await pool.query(
        `UPDATE users
         SET ${assignments.join(", ")}, updated_at = NOW()
         WHERE id = $${values.length}
         RETURNING ${userColumns}`,
        values
    );
    return result.rows[0] || null;
};

export const deleteUser = async (id) => {
    const result = await pool.query(
        "DELETE FROM users WHERE id = $1",
        [id]
    );
    return result.rowCount > 0;
};
