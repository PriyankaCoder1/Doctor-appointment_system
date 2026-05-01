package com.doctorapp.repository;

import com.doctorapp.model.Appointment;
import com.doctorapp.model.Doctor;
import com.doctorapp.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    
    List<Appointment> findByDoctorOrderByAppointmentDateDescAppointmentTimeDesc(Doctor doctor);
    
    List<Appointment> findByPatientOrderByAppointmentDateDescAppointmentTimeDesc(Patient patient);
    
    List<Appointment> findByDoctorAndAppointmentDate(Doctor doctor, LocalDate date);
    
    List<Appointment> findByPatientAndAppointmentDate(Patient patient, LocalDate date);
    
    @Query("SELECT a FROM Appointment a WHERE a.doctor.id = :doctorId AND a.appointmentDate = :date AND a.appointmentTime = :time")
    Optional<Appointment> findByDoctorAndDateTime(@Param("doctorId") Long doctorId, 
                                                 @Param("date") LocalDate date, 
                                                 @Param("time") LocalTime time);
    
    @Query("SELECT a FROM Appointment a WHERE a.doctor.id = :doctorId AND a.appointmentDate >= :startDate AND a.appointmentDate <= :endDate")
    List<Appointment> findByDoctorAndDateRange(@Param("doctorId") Long doctorId, 
                                              @Param("startDate") LocalDate startDate, 
                                              @Param("endDate") LocalDate endDate);
    
    @Query("SELECT a FROM Appointment a WHERE a.patient.id = :patientId AND a.appointmentDate >= :startDate AND a.appointmentDate <= :endDate")
    List<Appointment> findByPatientAndDateRange(@Param("patientId") Long patientId, 
                                               @Param("startDate") LocalDate startDate, 
                                               @Param("endDate") LocalDate endDate);
    
    List<Appointment> findByStatus(Appointment.AppointmentStatus status);
    
    @Query("SELECT a FROM Appointment a WHERE a.appointmentDate >= :today ORDER BY a.appointmentDate, a.appointmentTime")
    List<Appointment> findUpcomingAppointments(@Param("today") LocalDate today);
} 