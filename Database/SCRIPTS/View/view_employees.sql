CREATE VIEW view_employees AS
SELECT
    e.id,
    e.first_name,
    e.last_name,
    e.email,
    e.phone_number,
    e.birth_date,
    e.hire_date,
    e.separation_date,
    e.salary,
    e.address,
    e.emergency_contact_name,
    e.emergency_contact_number,

    d.name AS department,
    p.name AS position,
    g.name AS gender

FROM employees e
LEFT JOIN department d
    ON d.id = e.department_id
LEFT JOIN position p
    ON p.id = e.position_id
LEFT JOIN gender g
    ON g.id = e.gender_id;