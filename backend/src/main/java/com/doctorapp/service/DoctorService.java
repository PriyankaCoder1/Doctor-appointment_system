package com.doctorapp.service;

import com.doctorapp.dto.AppointmentDto;
import com.doctorapp.dto.AvailabilitySlotRequest;
import com.doctorapp.dto.AvailabilitySlotResponse;
import com.doctorapp.dto.ReplaceAvailabilityRequest;
import com.doctorapp.model.Appointment;
import com.doctorapp.model.Doctor;
import com.doctorapp.model.DoctorAvailability;
import com.doctorapp.model.User;
import com.doctorapp.repository.AppointmentRepository;
import com.doctorapp.repository.DoctorAvailabilityRepository;
import com.doctorapp.repository.DoctorRepository;
import com.doctorapp.repository.UserRepository;
import com.doctorapp.util.SecurityUtil;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
public class DoctorService {

    private final UserRepository userRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;
    private final DoctorAvailabilityRepository doctorAvailabilityRepository;

    public DoctorService(UserRepository userRepository,
                         DoctorRepository doctorRepository,
                         AppointmentRepository appointmentRepository,
                         DoctorAvailabilityRepository doctorAvailabilityRepository) {
        this.userRepository = userRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentRepository = appointmentRepository;
        this.doctorAvailabilityRepository = doctorAvailabilityRepository;
    }

    @Transactional(readOnly = true)
    public List<AppointmentDto> listMyAppointments() {
        Doctor doctor = resolveCurrentDoctor();
        return appointmentRepository.findByDoctorOrderByAppointmentDateDescAppointmentTimeDesc(doctor).stream()
                .map(this::toAppointmentDto)
                .toList();
    }

    @Transactional
    public List<AvailabilitySlotResponse> replaceAvailability(ReplaceAvailabilityRequest request) {
        Doctor doctor = resolveCurrentDoctor();

        List<AvailabilitySlotRequest> slots =
                request.getSlots() != null ? request.getSlots() : List.of();

        for (AvailabilitySlotRequest slot : slots) {
            if (!slot.getStartTime().isBefore(slot.getEndTime())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "startTime must be before endTime");
            }
        }

        doctorAvailabilityRepository.deleteByDoctor_Id(doctor.getId());

        List<DoctorAvailability> saved = new ArrayList<>();
        for (AvailabilitySlotRequest slot : slots) {
            DoctorAvailability entity = new DoctorAvailability();
            entity.setDoctor(doctor);
            entity.setDayOfWeek(slot.getDayOfWeek());
            entity.setStartTime(slot.getStartTime());
            entity.setEndTime(slot.getEndTime());
            entity.setIsAvailable(slot.getIsAvailable() != null ? slot.getIsAvailable() : true);
            saved.add(doctorAvailabilityRepository.save(entity));
        }

        return saved.stream()
                .map(s -> new AvailabilitySlotResponse(s.getId(), s.getDayOfWeek(), s.getStartTime(),
                        s.getEndTime(), s.getIsAvailable()))
                .toList();
    }

    @Transactional
    public AppointmentDto updateAppointmentStatus(Long appointmentId, Appointment.AppointmentStatus newStatus) {
        Doctor doctor = resolveCurrentDoctor();
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));

        if (!appointment.getDoctor().getId().equals(doctor.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot modify this appointment");
        }

        appointment.setStatus(newStatus);
        Appointment saved = appointmentRepository.save(appointment);
        return toAppointmentDto(saved);
    }

    private Doctor resolveCurrentDoctor() {
        String email = SecurityUtil.requireAuthenticatedEmail();
        User user = userRepository.findByEmailAndIsActiveTrue(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));

        if (user.getRole() != User.UserRole.DOCTOR) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Doctor role required");
        }

        return doctorRepository.findByUser_Id(user.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Doctor profile is missing; please contact administration"));
    }

    private AppointmentDto toAppointmentDto(Appointment a) {
        AppointmentDto dto = new AppointmentDto();
        dto.setId(a.getId());
        dto.setDoctorId(a.getDoctor().getId());
        dto.setDoctorName(a.getDoctor().getUser().getName());
        dto.setPatientId(a.getPatient().getId());
        dto.setPatientName(a.getPatient().getUser().getName());
        dto.setAppointmentDate(a.getAppointmentDate());
        dto.setAppointmentTime(a.getAppointmentTime());
        dto.setStatus(a.getStatus());
        dto.setNotes(a.getNotes());
        dto.setSymptoms(a.getSymptoms());
        dto.setDiagnosis(a.getDiagnosis());
        dto.setPrescription(a.getPrescription());
        dto.setCreatedAt(a.getCreatedAt());
        return dto;
    }
}
