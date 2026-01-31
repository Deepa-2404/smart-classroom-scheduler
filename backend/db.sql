CREATE DATABASE IF NOT EXISTS smart_scheduler;
USE smart_scheduler;

-- Classrooms table
CREATE TABLE classrooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(50) NOT NULL UNIQUE,
    capacity INT NOT NULL,
    type VARCHAR(50) DEFAULT 'Lecture',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Faculty table
CREATE TABLE faculty (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Batches table
CREATE TABLE batches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    batch_name VARCHAR(100) NOT NULL UNIQUE,
    strength INT NOT NULL,
    course VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Schedule table
CREATE TABLE schedule (
    id INT AUTO_INCREMENT PRIMARY KEY,
    subject VARCHAR(100) NOT NULL,
    faculty_id INT NOT NULL,
    batch_id INT NOT NULL,
    classroom_id INT NOT NULL,
    day VARCHAR(20) NOT NULL,
    time_slot VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (faculty_id) REFERENCES faculty(id) ON DELETE CASCADE,
    FOREIGN KEY (batch_id) REFERENCES batches(id) ON DELETE CASCADE,
    FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE,
    UNIQUE KEY unique_schedule (classroom_id, day, time_slot),
    UNIQUE KEY unique_faculty_schedule (faculty_id, day, time_slot),
    UNIQUE KEY unique_batch_schedule (batch_id, day, time_slot)
);

-- Sample data
INSERT INTO classrooms (room_number, capacity, type) VALUES
('A101', 60, 'Lecture Hall'),
('A102', 45, 'Lecture Hall'),
('B201', 30, 'Lab'),
('B202', 40, 'Lecture Hall'),
('C301', 100, 'Auditorium');

INSERT INTO faculty (name, email, department) VALUES
('Dr. Smith', 'smith@college.edu', 'Computer Science'),
('Prof. Johnson', 'johnson@college.edu', 'Mathematics'),
('Dr. Williams', 'williams@college.edu', 'Physics'),
('Prof. Brown', 'brown@college.edu', 'Chemistry'),
('Dr. Davis', 'davis@college.edu', 'Biology');

INSERT INTO batches (batch_name, strength, course) VALUES
('CS-2024', 60, 'Computer Science'),
('MATH-2024', 45, 'Mathematics'),
('PHY-2024', 40, 'Physics'),
('CHEM-2024', 35, 'Chemistry'),
('BIO-2024', 30, 'Biology');

INSERT INTO schedule (subject, faculty_id, batch_id, classroom_id, day, time_slot) VALUES
('Data Structures', 1, 1, 1, 'Monday', '9:00-10:00'),
('Calculus', 2, 2, 2, 'Monday', '10:00-11:00'),
('Thermodynamics', 3, 3, 3, 'Tuesday', '11:00-12:00'),
('Organic Chemistry', 4, 4, 4, 'Wednesday', '14:00-15:00'),
('Genetics', 5, 5, 5, 'Thursday', '15:00-16:00');