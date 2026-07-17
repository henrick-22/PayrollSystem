const db = require("@config/db");

exports.getAll = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            name,
            active
        FROM \`position\`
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
        FROM \`position\`
        WHERE id = ?
    `, [id]);

    return rows[0];

};

exports.create = async (position) => {

    const [result] = await db.query(`
        INSERT INTO \`position\` (
            name,
            active
        )
        VALUES (?, ?)
    `, [
        position.name,
        position.active
    ]);

    return result.insertId;

};

exports.update = async (id, position) => {

    await db.query(`
        UPDATE \`position\`
        SET
            name = ?,
            active = ?
        WHERE id = ?
    `, [
        position.name,
        position.active,
        id
    ]);

};

exports.delete = async (id) => {

    await db.query(`
        DELETE FROM \`position\`
        WHERE id = ?
    `, [id]);

};

exports.nameExists = async (name, id = null) => {

    let query = `
        SELECT id
        FROM \`position\`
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