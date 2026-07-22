const pool = require("@config/db");

const logAudit = async ({ connection = null, userId, parentModule, subModule, action, oldValues = null, newValues = null, ipAddress = null }) => {
    try {
        const query = `
            INSERT INTO audit_logs (user_id, parent_module, sub_module, action, old_values, new_values, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        const oldValJSON = oldValues ? JSON.stringify(oldValues) : null;
        const newValJSON = newValues ? JSON.stringify(newValues) : null;

        const dbConn = connection || pool;

        await dbConn.execute(query, [
            userId || null,
            parentModule,
            subModule,
            action,
            oldValJSON,
            newValJSON,
            ipAddress || null
        ]);
    } catch (error) {
        console.error('Failed to save audit log:', error);
    }
};

module.exports = { logAudit };