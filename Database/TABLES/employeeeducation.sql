CREATE TABLE employee_education (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    school_name VARCHAR(200) NOT NULL,
    degree VARCHAR(150) DEFAULT NULL,
    course VARCHAR(150) DEFAULT NULL,
    year_graduated YEAR DEFAULT NULL,
    honors VARCHAR(150) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id)
        REFERENCES employees(id)
        ON DELETE CASCADE
);