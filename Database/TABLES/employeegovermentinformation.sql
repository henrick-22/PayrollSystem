CREATE TABLE employee_government_information (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    sss_number VARCHAR(30) DEFAULT NULL,
    philhealth_number VARCHAR(30) DEFAULT NULL,
    pagibig_number VARCHAR(30) DEFAULT NULL,
    tin_number VARCHAR(30) DEFAULT NULL,
    FOREIGN KEY (employee_id)
        REFERENCES employees(id)
        ON DELETE CASCADE
);