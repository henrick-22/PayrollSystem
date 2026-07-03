const db = require("../config/db");

exports.getAll = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            name
        FROM department
        WHERE active = 1
        ORDER BY name
    `);

    return rows;

};