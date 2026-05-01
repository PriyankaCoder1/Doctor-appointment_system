package com.doctorapp.controller;

import com.doctorapp.model.Doctor;
import com.doctorapp.model.Specialty;
import com.doctorapp.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/doctors")
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        List<Doctor> doctors = adminService.getAllDoctors();
        return ResponseEntity.ok(doctors);
    }

    @PostMapping("/doctors")
    public ResponseEntity<Doctor> addDoctor(@RequestBody Doctor doctor) {
        Doctor savedDoctor = adminService.addDoctor(doctor);
        return ResponseEntity.ok(savedDoctor);
    }

    @GetMapping("/specialties")
    public ResponseEntity<List<Specialty>> getAllSpecialties() {
        List<Specialty> specialties = adminService.getAllSpecialties();
        return ResponseEntity.ok(specialties);
    }

    @PostMapping("/specialties")
    public ResponseEntity<Specialty> addSpecialty(@RequestBody Specialty specialty) {
        Specialty savedSpecialty = adminService.addSpecialty(specialty);
        return ResponseEntity.ok(savedSpecialty);
    }
}
