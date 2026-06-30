const db = require('../config/db');

exports.findByUsername = async (username) => {

    const [rows] = await db.query(
        `
        SELECT
            u.id,
            u.username,
            u.email,
            u.password_hash,
            u.role_id,
            u.active,
            r.name AS role_name
        FROM users u
        LEFT JOIN roles r
            ON u.role_id = r.id
        WHERE u.username = ?
        `,
        [username]
    );

    return rows[0];

};