package com.doctorapp.repository;

import com.doctorapp.model.DoctorAvailability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DoctorAvailabilityRepository extends JpaRepository<DoctorAvailability, Long> {

    List<DoctorAvailability> findByDoctor_Id(Long doctorId);

    @Modifying(clearAutomatically = true)
    void deleteByDoctor_Id(Long doctorId);
}
