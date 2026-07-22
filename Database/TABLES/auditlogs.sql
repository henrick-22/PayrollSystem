CREATE TABLE IF NOT EXISTS audit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    parent_module VARCHAR(50) NOT NULL,
    sub_module VARCHAR(50) NOT NULL,
    action VARCHAR(20) NOT NULL,
    old_values JSON NULL,                 
    new_values JSON NULL,                 
    ip_address VARCHAR(45) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);