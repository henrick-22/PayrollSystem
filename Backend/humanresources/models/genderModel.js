const db = require("@config/db");

exports.getAll = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            name,
            active
        FROM gender
        WHERE active = 1
        ORDER BY name
    `);

    return rows;

};