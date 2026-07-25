const db = require("@config/db");

const getEmployeeAuditLogs = async ({ dateFrom, dateTo, subFilterId }) => {
    let query = `
        SELECT 
            a.*, 
            u.username AS username
        FROM audit_logs a
        LEFT JOIN users u ON a.user_id = u.id
        WHERE a.parent_module = ? 
          AND a.sub_module = ?
    `;

    const params = ["HUMAN RESOURCES", "EMPLOYEE"];

    if (subFilterId && subFilterId !== "all") {
        query += ` AND (
            JSON_UNQUOTE(JSON_EXTRACT(a.old_values, '$.id')) = ?
            OR JSON_UNQUOTE(JSON_EXTRACT(a.new_values, '$.id')) = ?
        )`;
        params.push(subFilterId, subFilterId);
    }

    const start = dateFrom || "1800-01-01";
    const end = `${dateTo || "9999-12-31"} 23:59:59`;
    query += " AND a.created_at BETWEEN ? AND ?";
    params.push(start, end);

    query += " ORDER BY a.created_at ASC";

    const [auditLogs] = await db.query(query, params);

    const [positions] = await db.query("SELECT id, name FROM positions");
    const [departments] = await db.query("SELECT id, name FROM departments");
    const [genders] = await db.query("SELECT id, name FROM genders");

    const positionMap = {};
    positions.forEach(p => { positionMap[String(p.id)] = p.name; });

    const departmentMap = {};
    departments.forEach(d => { departmentMap[String(d.id)] = d.name; });

    const genderMap = {};
    genders.forEach(g => { genderMap[String(g.id)] = g.name; });

    const replaceIdsWithNames = (val) => {
        if (!val) return val;
        try {
            let data = typeof val === "string" ? JSON.parse(val) : val;

            if (typeof data === "object" && data !== null) {
                if (data.position_id && positionMap[String(data.position_id)]) {
                    data.position = positionMap[String(data.position_id)];
                    delete data.position_id;
                }
                if (data.department_id && departmentMap[String(data.department_id)]) {
                    data.department = departmentMap[String(data.department_id)];
                    delete data.department_id;
                }
                if (data.gender_id && genderMap[String(data.gender_id)]) {
                    data.gender = genderMap[String(data.gender_id)];
                    delete data.gender_id;
                }
            }

            return typeof val === "string" ? JSON.stringify(data) : data;
        } catch (e) {
            return val;
        }
    };

    const processedLogs = auditLogs.map(log => {
        return {
            ...log,
            old_values: replaceIdsWithNames(log.old_values),
            new_values: replaceIdsWithNames(log.new_values)
        };
    });

    return processedLogs;
};

module.exports = {
    getEmployeeAuditLogs
};