const db = require("@config/db");

const SEARCH_CONDITION = `
    CAST(id AS CHAR) LIKE ?
    OR first_name LIKE ?
    OR last_name LIKE ?
    OR email LIKE ?
    OR phone_number LIKE ?
    OR department LIKE ?
    OR position LIKE ?
    OR gender LIKE ?
`;

exports.getEmployees = async ({
    page = 1,
    pageSize = 10,
    search = ""
}) => {

    const parsedPage = parseInt(page, 10) || 1;
    const parsedPageSize = parseInt(pageSize, 10) || 10;
    const offset = (parsedPage - 1) * parsedPageSize;

    const searchValue = `%${search}%`;
    const searchParams = Array(8).fill(searchValue);

    const [countRows] = await db.query(
        `
        SELECT COUNT(*) AS total
        FROM view_employees
        WHERE ${SEARCH_CONDITION}
        `,
        searchParams
    );

    const totalRecords = countRows[0].total;

    const [rows] = await db.query(
        `
        SELECT
            id,
            first_name,
            last_name,
            email,
            phone_number,
            birth_date,
            DATE_FORMAT(hire_date, '%Y-%m-%d') AS hire_date,
            DATE_FORMAT(separation_date, '%Y-%m-%d') AS separation_date,
            salary,
            address,
            emergency_contact_name,
            emergency_contact_number,
            active,
            department_id,
            department,
            position_id,
            position,
            gender_id,
            gender
        FROM view_employees
        WHERE ${SEARCH_CONDITION}
        LIMIT ?
        OFFSET ?
        `,
        [
            ...searchParams,
            parsedPageSize,
            offset
        ]
    );

    return {
        data: rows,
        pagination: {
            page: parsedPage,
            pageSize: parsedPageSize,
            totalRecords,
            totalPages: Math.ceil(totalRecords / parsedPageSize) || 1
        }
    };
};

exports.emailExists = async (connection, email, id = null) => {

    let query = `
        SELECT id
        FROM employees
        WHERE email = ?
    `;

    const params = [email];

    if (id) {
        query += ` AND id <> ?`;
        params.push(id);
    }
    console.log(query);
    console.log(params);

    query += ` LIMIT 1`;

    const [rows] = await connection.query(query, params);
    console.log(rows);


    return rows.length > 0;
};

exports.getById = async (id) => {

    const [rows] = await db.query(
        `
        SELECT
            id,
            first_name,
            last_name,
            email,
            phone_number,
            birth_date,
            hire_date,
            separation_date,
            salary,
            address,
            emergency_contact_name,
            emergency_contact_number,
            active,
            department_id,
            department,
            position_id,
            position,
            gender_id,
            gender
        FROM view_employees
        WHERE id = ?
        `,
        [id]
    );

    return rows[0] || null;
};

// ... (panatilihin ang ibang functions tulad ng getEmployees, emailExists, getById)

exports.create = async (connection, employee) => {
    const [result] = await connection.query(
        `
        INSERT INTO employees
        (
            first_name, last_name, email, phone_number, birth_date, 
            hire_date, separation_date, salary, address, 
            emergency_contact_name, emergency_contact_number, 
            department_id, position_id, gender_id, active
        )
        VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            employee.first_name,
            employee.last_name,
            employee.email,
            employee.phone_number ?? null,
            employee.birth_date,
            employee.hire_date,
            employee.separation_date ?? null,
            employee.salary,
            employee.address ?? null,
            employee.emergency_contact_name ?? null,
            employee.emergency_contact_number ?? null,
            employee.department_id,
            employee.position_id,
            employee.gender_id,
            employee.active 
        ]
    );

    return result.insertId;
};

exports.update = async (connection, id, employee) => {
    await connection.query(
        `
        UPDATE employees
        SET
            first_name = ?,
            last_name = ?,
            email = ?,
            phone_number = ?,
            birth_date = ?,
            hire_date = ?,
            separation_date = ?,
            salary = ?,
            address = ?,
            emergency_contact_name = ?,
            emergency_contact_number = ?,
            department_id = ?,
            position_id = ?,
            gender_id = ?,
            active = ? 
        WHERE id = ?
        `,
        [
            employee.first_name,
            employee.last_name,
            employee.email,
            employee.phone_number ?? null,
            employee.birth_date,
            employee.hire_date,
            employee.separation_date ?? null,
            employee.salary,
            employee.address ?? null,
            employee.emergency_contact_name ?? null,
            employee.emergency_contact_number ?? null,
            employee.department_id,
            employee.position_id,
            employee.gender_id,
            employee.active,
            id
        ]
    );
};


exports.remove = async (connection, id) => {

    await connection.query(
        `
        DELETE FROM employees
        WHERE id = ?
        `,
        [id]
    );
};