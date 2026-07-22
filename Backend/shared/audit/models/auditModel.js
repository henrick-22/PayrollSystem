const db = require("@config/db");

const AuditModel = {
    find: async (filters = {}) => {
        let query = `
            SELECT 
                a.*, 
                u.username AS username
            FROM audit_logs a
            LEFT JOIN users u ON a.user_id = u.id
            WHERE 1=1
        `;

        const params = [];

        if (filters.parentModule) {
            query += " AND a.parent_module = ?";
            params.push(filters.parentModule);
        }

        if (filters.subModule) {
            query += " AND a.sub_module = ?";
            params.push(filters.subModule);
        }

        if (filters.subFilterId && filters.subFilterId !== "all") {
            query += ` AND (
                JSON_UNQUOTE(JSON_EXTRACT(a.old_values, '$.id')) = ?
                OR JSON_UNQUOTE(JSON_EXTRACT(a.new_values, '$.id')) = ?
            )`;
            params.push(filters.subFilterId, filters.subFilterId);
        }

        if (filters.dateFrom && filters.dateTo) {
            query += " AND a.created_at BETWEEN ? AND ?";
            const endDate = `${filters.dateTo} 23:59:59`;
            params.push(filters.dateFrom, endDate);
        }

        query += " ORDER BY a.created_at ASC";

        const [rows] = await db.query(query, params);
        return rows;
    }
};

module.exports = AuditModel;