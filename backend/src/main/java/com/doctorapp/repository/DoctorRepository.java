package com.doctorapp.repository;

import com.doctorapp.model.Doctor;
import com.doctorapp.model.Specialty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    
    List<Doctor> findBySpecialtyAndIsAvailableTrue(Specialty specialty);
    
    List<Doctor> findByIsAvailableTrue();
    
    Optional<Doctor> findByUser_Id(Long userId);

    @Query("SELECT DISTINCT d FROM Doctor d JOIN FETCH d.user JOIN FETCH d.specialty WHERE d.isAvailable = true")
    List<Doctor> findAllAvailableWithDetails();

    @Query("SELECT DISTINCT d FROM Doctor d JOIN FETCH d.user JOIN FETCH d.specialty WHERE d.isAvailable = true AND d.specialty.id = :specialtyId")
    List<Doctor> findAvailableWithDetailsBySpecialtyId(@Param("specialtyId") Long specialtyId);
    
    @Query("SELECT d FROM Doctor d WHERE d.specialty.id = :specialtyId AND d.isAvailable = true")
    List<Doctor> findBySpecialtyIdAndAvailable(@Param("specialtyId") Long specialtyId);
    
    @Query("SELECT d FROM Doctor d JOIN d.user u WHERE u.role = 'DOCTOR' AND d.isAvailable = true")
    List<Doctor> findAllAvailableDoctors();
} 