const db = require("@config/db");

exports.getAll = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            name,
            active
        FROM gender
        ORDER BY name
    `);

    return rows;

};

exports.getById = async (id) => {

    const [rows] = await db.query(`
        SELECT
            id,
            name,
            active
        FROM gender
        WHERE id = ?
    `, [id]);

    return rows[0];

};

exports.create = async (gender) => {

    const [result] = await db.query(`
        INSERT INTO gender (
            name,
            active
        )
        VALUES (?, ?)
    `, [
        gender.name,
        gender.active
    ]);

    return result.insertId;

};

exports.update = async (id, gender) => {

    await db.query(`
        UPDATE gender
        SET
            name = ?,
            active = ?
        WHERE id = ?
    `, [
        gender.name,
        gender.active,
        id
    ]);

};

exports.delete = async (id) => {

    await db.query(`
        DELETE FROM gender
        WHERE id = ?
    `, [id]);

};

exports.nameExists = async (name, id = null) => {

    let query = `
        SELECT id
        FROM gender
        WHERE name = ?
    `;

    const params = [name];

    if (id) {
        query += ` AND id <> ?`;
        params.push(id);
    }

    const [rows] = await db.query(query, params);

    return rows.length > 0;

};