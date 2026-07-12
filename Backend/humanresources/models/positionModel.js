const db = require("@config/db");

exports.getAll = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            name,
            active
        FROM position
        WHERE active = 1
        ORDER BY name
    `);

    return rows;

};