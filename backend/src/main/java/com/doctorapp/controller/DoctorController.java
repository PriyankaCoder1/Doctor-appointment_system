package com.doctorapp.controller;

import com.doctorapp.dto.AppointmentDto;
import com.doctorapp.dto.AvailabilitySlotResponse;
import com.doctorapp.dto.ReplaceAvailabilityRequest;
import com.doctorapp.dto.UpdateAppointmentStatusRequest;
import com.doctorapp.service.DoctorService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/doctor")
@CrossOrigin(origins = "http://localhost:3000")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<AppointmentDto>> listAppointments() {
        return ResponseEntity.ok(doctorService.listMyAppointments());
    }

    @PutMapping("/availability")
    public ResponseEntity<List<AvailabilitySlotResponse>> replaceAvailability(
            @Valid @RequestBody ReplaceAvailabilityRequest request) {
        return ResponseEntity.ok(doctorService.replaceAvailability(request));
    }

    @PutMapping("/appointments/{id}/status")
    public ResponseEntity<AppointmentDto> updateAppointmentStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateAppointmentStatusRequest request) {
        return ResponseEntity.ok(doctorService.updateAppointmentStatus(id, request.getStatus()));
    }
}
