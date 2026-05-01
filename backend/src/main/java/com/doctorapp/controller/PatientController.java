package com.doctorapp.controller;

import com.doctorapp.dto.AppointmentDto;
import com.doctorapp.dto.BookAppointmentRequest;
import com.doctorapp.dto.DoctorPublicDto;
import com.doctorapp.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/patient")
@CrossOrigin(origins = "http://localhost:3000")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @GetMapping("/doctors")
    public ResponseEntity<List<DoctorPublicDto>> listDoctors(@RequestParam(required = false) Long specialtyId) {
        return ResponseEntity.ok(patientService.listAvailableDoctors(specialtyId));
    }

    @PostMapping("/appointments")
    public ResponseEntity<AppointmentDto> bookAppointment(@Valid @RequestBody BookAppointmentRequest request) {
        return ResponseEntity.ok(patientService.bookAppointment(request));
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<AppointmentDto>> listAppointments() {
        return ResponseEntity.ok(patientService.listMyAppointments());
    }

    @DeleteMapping("/appointments/{id}")
    public ResponseEntity<Void> cancelAppointment(@PathVariable Long id) {
        patientService.cancelAppointment(id);
        return ResponseEntity.noContent().build();
    }
}
