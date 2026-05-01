package com.doctorapp.service;

import com.doctorapp.model.Doctor;
import com.doctorapp.model.Specialty;
import com.doctorapp.repository.DoctorRepository;
import com.doctorapp.repository.SpecialtyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {

    private final DoctorRepository doctorRepository;
    private final SpecialtyRepository specialtyRepository;

    public AdminService(DoctorRepository doctorRepository, SpecialtyRepository specialtyRepository) {
        this.doctorRepository = doctorRepository;
        this.specialtyRepository = specialtyRepository;
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Doctor addDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    public List<Specialty> getAllSpecialties() {
        return specialtyRepository.findAll();
    }

    public Specialty addSpecialty(Specialty specialty) {
        return specialtyRepository.save(specialty);
    }
}
