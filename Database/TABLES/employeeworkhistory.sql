CREATE TABLE employee_work_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    company_name VARCHAR(150) NOT NULL,
    position VARCHAR(100) NOT NULL,
    date_from DATE NOT NULL,
    date_to DATE DEFAULT NULL,
    salary DECIMAL(10,2) DEFAULT NULL,
    responsibilities TEXT DEFAULT NULL,
    reason_for_leaving VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id)
        REFERENCES employees(id)
        ON DELETE CASCADE
);