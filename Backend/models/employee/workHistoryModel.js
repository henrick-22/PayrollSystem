const db = require("../../config/db");

const Formatter = require("../../utils/formatter");

exports.getByEmployeeId = async (employeeId) => {

    const [rows] = await db.query(
        `
        SELECT
            id,
            company_name,
            position,
            DATE_FORMAT(date_from, '%Y-%m-%d') AS date_from,
            DATE_FORMAT(date_to, '%Y-%m-%d') AS date_to,
            salary,
            responsibilities,
            reason_for_leaving
        FROM employee_work_history
        WHERE employee_id = ?
        ORDER BY date_from DESC
        `,
        [employeeId]
    );

    return rows;

};

exports.create = async (
    connection,
    employeeId,
    workHistory
) => {

    const [result] = await connection.query(
        `
        INSERT INTO employee_work_history
        (
            employee_id,
            company_name,
            position,
            date_from,
            date_to,
            salary,
            responsibilities,
            reason_for_leaving
        )
        VALUES
        (
            ?, ?, ?, ?, ?, ?, ?, ?
        )
        `,
        [
            employeeId,

            Formatter.trim(workHistory.company_name),

            Formatter.trim(workHistory.position),

            workHistory.date_from,

            Formatter.emptyToNull(workHistory.date_to),

            Formatter.emptyToNull(workHistory.salary),

            Formatter.emptyToNull(workHistory.responsibilities),

            Formatter.emptyToNull(workHistory.reason_for_leaving)
        ]
    );

    return result.insertId;

};

exports.update = async (
    connection,
    id,
    workHistory
) => {

    await connection.query(
        `
        UPDATE employee_work_history
        SET
            company_name = ?,
            position = ?,
            date_from = ?,
            date_to = ?,
            salary = ?,
            responsibilities = ?,
            reason_for_leaving = ?
        WHERE id = ?
        `,
        [

            Formatter.trim(workHistory.company_name),

            Formatter.trim(workHistory.position),

            workHistory.date_from,

            Formatter.emptyToNull(workHistory.date_to),

            Formatter.emptyToNull(workHistory.salary),

            Formatter.emptyToNull(workHistory.responsibilities),

            Formatter.emptyToNull(workHistory.reason_for_leaving),

            id

        ]
    );

};

exports.remove = async (
    connection,
    id
) => {

    await connection.query(
        `
        DELETE
        FROM employee_work_history
        WHERE id = ?
        `,
        [id]
    );

};