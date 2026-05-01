-- Sample data for Online Doctor Appointment System
-- Insert this after running schema.sql

USE doctor_appointment_system;

-- Insert sample specialties
INSERT INTO specialties (name, description) VALUES
('Cardiology', 'Heart and cardiovascular system specialists'),
('Dermatology', 'Skin, hair, and nail conditions'),
('Neurology', 'Brain and nervous system disorders'),
('Orthopedics', 'Bones, joints, and musculoskeletal system'),
('Pediatrics', 'Children and adolescent healthcare'),
('Psychiatry', 'Mental health and behavioral disorders'),
('General Medicine', 'General health and wellness'),
('Dentistry', 'Oral health and dental care');

-- Insert sample users (password: password123 - hashed with BCrypt)
INSERT INTO users (name, email, password, role) VALUES
-- Admin users
('Admin User', 'admin@hospital.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN'),

-- Doctor users
('Dr. Sarah Johnson', 'sarah.johnson@hospital.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'DOCTOR'),
('Dr. Michael Chen', 'michael.chen@hospital.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'DOCTOR'),
('Dr. Emily Davis', 'emily.davis@hospital.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'DOCTOR'),
('Dr. Robert Wilson', 'robert.wilson@hospital.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'DOCTOR'),
('Dr. Lisa Brown', 'lisa.brown@hospital.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'DOCTOR'),

-- Patient users
('John Smith', 'john.smith@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'PATIENT'),
('Mary Johnson', 'mary.johnson@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'PATIENT'),
('David Wilson', 'david.wilson@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'PATIENT'),
('Sarah Davis', 'sarah.davis@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'PATIENT'),
('James Miller', 'james.miller@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'PATIENT');

-- Insert doctor profiles
INSERT INTO doctors (user_id, specialty_id, bio, experience_years, consultation_fee) VALUES
(2, 1, 'Experienced cardiologist with over 15 years of practice. Specializes in interventional cardiology and heart failure management.', 15, 150.00),
(3, 2, 'Board-certified dermatologist with expertise in skin cancer detection and cosmetic dermatology.', 12, 120.00),
(4, 3, 'Neurologist specializing in stroke treatment and neurological disorders. Research focus on Alzheimer\'s disease.', 18, 180.00),
(5, 4, 'Orthopedic surgeon with expertise in joint replacement and sports medicine. Former team physician for professional athletes.', 20, 200.00),
(6, 5, 'Pediatrician with 10 years of experience in child healthcare. Specializes in developmental pediatrics.', 10, 100.00);

-- Insert patient profiles
INSERT INTO patients (user_id, age, gender, contact_number, address, medical_history) VALUES
(7, 35, 'MALE', '+1-555-0101', '123 Main St, City, State 12345', 'No significant medical history'),
(8, 28, 'FEMALE', '+1-555-0102', '456 Oak Ave, City, State 12345', 'Allergic to penicillin'),
(9, 42, 'MALE', '+1-555-0103', '789 Pine Rd, City, State 12345', 'Hypertension, controlled with medication'),
(10, 31, 'FEMALE', '+1-555-0104', '321 Elm St, City, State 12345', 'Asthma, uses inhaler as needed'),
(11, 55, 'MALE', '+1-555-0105', '654 Maple Dr, City, State 12345', 'Diabetes type 2, well controlled');

-- Insert doctor availability (for the next 2 weeks)
INSERT INTO doctor_availability (doctor_id, day_of_week, start_time, end_time) VALUES
-- Dr. Sarah Johnson (Cardiology) - Monday to Friday
(1, 'MONDAY', '09:00:00', '17:00:00'),
(1, 'TUESDAY', '09:00:00', '17:00:00'),
(1, 'WEDNESDAY', '09:00:00', '17:00:00'),
(1, 'THURSDAY', '09:00:00', '17:00:00'),
(1, 'FRIDAY', '09:00:00', '17:00:00'),

-- Dr. Michael Chen (Dermatology) - Monday to Friday
(2, 'MONDAY', '10:00:00', '18:00:00'),
(2, 'TUESDAY', '10:00:00', '18:00:00'),
(2, 'WEDNESDAY', '10:00:00', '18:00:00'),
(2, 'THURSDAY', '10:00:00', '18:00:00'),
(2, 'FRIDAY', '10:00:00', '18:00:00'),

-- Dr. Emily Davis (Neurology) - Tuesday to Saturday
(3, 'TUESDAY', '08:00:00', '16:00:00'),
(3, 'WEDNESDAY', '08:00:00', '16:00:00'),
(3, 'THURSDAY', '08:00:00', '16:00:00'),
(3, 'FRIDAY', '08:00:00', '16:00:00'),
(3, 'SATURDAY', '09:00:00', '15:00:00'),

-- Dr. Robert Wilson (Orthopedics) - Monday to Friday
(4, 'MONDAY', '08:30:00', '16:30:00'),
(4, 'TUESDAY', '08:30:00', '16:30:00'),
(4, 'WEDNESDAY', '08:30:00', '16:30:00'),
(4, 'THURSDAY', '08:30:00', '16:30:00'),
(4, 'FRIDAY', '08:30:00', '16:30:00'),

-- Dr. Lisa Brown (Pediatrics) - Monday to Friday
(5, 'MONDAY', '09:30:00', '17:30:00'),
(5, 'TUESDAY', '09:30:00', '17:30:00'),
(5, 'WEDNESDAY', '09:30:00', '17:30:00'),
(5, 'THURSDAY', '09:30:00', '17:30:00'),
(5, 'FRIDAY', '09:30:00', '17:30:00');

-- Insert sample appointments (for demonstration)
INSERT INTO appointments (doctor_id, patient_id, appointment_date, appointment_time, status, notes) VALUES
(1, 1, DATE_ADD(CURDATE(), INTERVAL 1 DAY), '10:00:00', 'CONFIRMED', 'Regular checkup'),
(2, 2, DATE_ADD(CURDATE(), INTERVAL 2 DAY), '14:00:00', 'SCHEDULED', 'Skin rash consultation'),
(3, 3, DATE_ADD(CURDATE(), INTERVAL 3 DAY), '11:00:00', 'SCHEDULED', 'Headache evaluation'),
(4, 4, DATE_ADD(CURDATE(), INTERVAL 1 DAY), '15:00:00', 'CONFIRMED', 'Knee pain assessment'),
(5, 5, DATE_ADD(CURDATE(), INTERVAL 2 DAY), '13:00:00', 'SCHEDULED', 'Child wellness check');

-- Display sample data
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Specialties', COUNT(*) FROM specialties
UNION ALL
SELECT 'Doctors', COUNT(*) FROM doctors
UNION ALL
SELECT 'Patients', COUNT(*) FROM patients
UNION ALL
SELECT 'Doctor Availability', COUNT(*) FROM doctor_availability
UNION ALL
SELECT 'Appointments', COUNT(*) FROM appointments; 