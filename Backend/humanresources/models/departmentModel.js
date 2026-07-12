const db = require("@config/db");

exports.getAll = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            name,
            active
        FROM department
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
        FROM department
        WHERE id = ?
    `, [id]);

    return rows[0];

};

exports.create = async (department) => {

    const [result] = await db.query(`
        INSERT INTO department (
            name,
            active
        )
        VALUES (?, ?)
    `, [
        department.name,
        department.active
    ]);

    return result.insertId;

};

exports.update = async (id, department) => {

    await db.query(`
        UPDATE department
        SET
            name = ?,
            active = ?
        WHERE id = ?
    `, [
        department.name,
        department.active,
        id
    ]);

};

exports.delete = async (id) => {

    await db.query(`
        DELETE FROM department
        WHERE id = ?
    `, [id]);

};

exports.nameExists = async (name, id = null) => {

    let query = `
        SELECT id
        FROM department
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