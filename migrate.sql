USE factory_management;

CREATE TABLE IF NOT EXISTS users_backup AS SELECT * FROM users;
CREATE TABLE IF NOT EXISTS machines_backup AS SELECT * FROM machines;
CREATE TABLE IF NOT EXISTS repair_logs_backup AS SELECT * FROM repair_logs;

ALTER TABLE assignment_log DROP FOREIGN KEY assignment_log_ibfk_1;
ALTER TABLE assignment_log DROP FOREIGN KEY assignment_log_ibfk_2;
ALTER TABLE assignment_log DROP FOREIGN KEY assignment_log_ibfk_3;
ALTER TABLE repair_logs DROP FOREIGN KEY repair_logs_ibfk_1;
ALTER TABLE repair_logs DROP FOREIGN KEY repair_logs_ibfk_2;
ALTER TABLE admin_actions DROP FOREIGN KEY admin_actions_ibfk_1;

DROP TABLE IF EXISTS assignment_log;
DROP TABLE IF EXISTS admin_actions;
DROP TABLE IF EXISTS repair_logs;
DROP TABLE IF EXISTS machines;

ALTER TABLE users DROP COLUMN role;

CREATE TABLE ADMIN (
    admin_id INT PRIMARY KEY,
    admin_code VARCHAR(50),
    FOREIGN KEY (admin_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE WORKER (
    worker_id INT PRIMARY KEY,
    department VARCHAR(100),
    FOREIGN KEY (worker_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE ENGINEER (
    engineer_id INT PRIMARY KEY,
    FOREIGN KEY (engineer_id) REFERENCES users(user_id) ON DELETE CASCADE
);

INSERT INTO ADMIN (admin_id, admin_code)
SELECT user_id, 'ADM-001' FROM users_backup WHERE role = 'admin';

INSERT INTO WORKER (worker_id, department)
SELECT user_id, 'General' FROM users_backup WHERE role = 'worker';

INSERT INTO ENGINEER (engineer_id)
SELECT user_id FROM users_backup WHERE role = 'engineer';

CREATE TABLE MACHINES (
    machine_id INT PRIMARY KEY AUTO_INCREMENT,
    machine_name VARCHAR(255) NOT NULL,
    server_name VARCHAR(255) DEFAULT 'Server Unassigned',
    location VARCHAR(255) NOT NULL,
    status ENUM('Running', 'Stopped', 'Maintenance') DEFAULT 'Stopped',
    assigned_worker_id INT,
    assigned_engineer_id INT,
    managed_by_admin_id INT,
    FOREIGN KEY (assigned_worker_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_engineer_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (managed_by_admin_id) REFERENCES ADMIN(admin_id) ON DELETE SET NULL
);

INSERT INTO MACHINES (machine_id, machine_name, server_name, location, status, assigned_worker_id, assigned_engineer_id, managed_by_admin_id)
SELECT machine_id, machine_name, server_name, location, status, assigned_worker_id, assigned_engineer_id, (SELECT admin_id FROM ADMIN LIMIT 1)
FROM machines_backup;

CREATE TABLE REPAIR_LOG (
    machine_id INT,
    log_no INT,
    repair_date DATE,
    description TEXT,
    PRIMARY KEY (machine_id, log_no),
    FOREIGN KEY (machine_id) REFERENCES MACHINES(machine_id) ON DELETE CASCADE
);

INSERT INTO REPAIR_LOG (machine_id, log_no, repair_date, description)
SELECT machine_id, log_id, repair_date, description
FROM repair_logs_backup;

CREATE TABLE USER_PHONE_NUMBERS (
    user_id INT,
    phone_number VARCHAR(20),
    PRIMARY KEY (user_id, phone_number),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

INSERT INTO USER_PHONE_NUMBERS (user_id, phone_number)
SELECT user_id, CONCAT('555-010', user_id) FROM users;

CREATE TABLE ENGINEER_SKILLS (
    engineer_id INT,
    skill VARCHAR(100),
    PRIMARY KEY (engineer_id, skill),
    FOREIGN KEY (engineer_id) REFERENCES ENGINEER(engineer_id) ON DELETE CASCADE
);

INSERT INTO ENGINEER_SKILLS (engineer_id, skill)
SELECT engineer_id, 'Mechanical Repair' FROM ENGINEER;

DROP TABLE users_backup;
DROP TABLE machines_backup;
DROP TABLE repair_logs_backup;
