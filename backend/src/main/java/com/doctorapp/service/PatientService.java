package com.doctorapp.service;

import com.doctorapp.dto.AppointmentDto;
import com.doctorapp.dto.BookAppointmentRequest;
import com.doctorapp.dto.DoctorPublicDto;
import com.doctorapp.model.Appointment;
import com.doctorapp.model.Doctor;
import com.doctorapp.model.DoctorAvailability;
import com.doctorapp.model.Patient;
import com.doctorapp.model.User;
import com.doctorapp.repository.AppointmentRepository;
import com.doctorapp.repository.DoctorAvailabilityRepository;
import com.doctorapp.repository.DoctorRepository;
import com.doctorapp.repository.PatientRepository;
import com.doctorapp.repository.UserRepository;
import com.doctorapp.util.SecurityUtil;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
public class PatientService {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;
    private final DoctorAvailabilityRepository doctorAvailabilityRepository;

    public PatientService(UserRepository userRepository,
                          PatientRepository patientRepository,
                          DoctorRepository doctorRepository,
                          AppointmentRepository appointmentRepository,
                          DoctorAvailabilityRepository doctorAvailabilityRepository) {
        this.userRepository = userRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentRepository = appointmentRepository;
        this.doctorAvailabilityRepository = doctorAvailabilityRepository;
    }

    @Transactional(readOnly = true)
    public List<DoctorPublicDto> listAvailableDoctors(Long specialtyId) {
        resolveCurrentPatient();
        List<Doctor> doctors = specialtyId == null
                ? doctorRepository.findAllAvailableWithDetails()
                : doctorRepository.findAvailableWithDetailsBySpecialtyId(specialtyId);
        return doctors.stream().map(this::toDoctorPublicDto).toList();
    }

    @Transactional
    public AppointmentDto bookAppointment(BookAppointmentRequest request) {
        Patient patient = resolveCurrentPatient();
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Doctor not found"));

        if (!Boolean.TRUE.equals(doctor.getIsAvailable())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Doctor is not accepting appointments");
        }

        LocalDate date = request.getAppointmentDate();
        LocalTime time = request.getAppointmentTime();
        validateAgainstDoctorAvailability(doctor.getId(), date, time);

        appointmentRepository.findByDoctorAndDateTime(doctor.getId(), date, time).ifPresent(a -> {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This time slot is already booked");
        });

        Appointment appointment = new Appointment();
        appointment.setDoctor(doctor);
        appointment.setPatient(patient);
        appointment.setAppointmentDate(date);
        appointment.setAppointmentTime(time);
        appointment.setStatus(Appointment.AppointmentStatus.SCHEDULED);
        appointment.setNotes(request.getNotes());
        appointment.setSymptoms(request.getSymptoms());

        Appointment saved = appointmentRepository.save(appointment);
        return toAppointmentDto(saved);
    }

    @Transactional(readOnly = true)
    public List<AppointmentDto> listMyAppointments() {
        Patient patient = resolveCurrentPatient();
        return appointmentRepository.findByPatientOrderByAppointmentDateDescAppointmentTimeDesc(patient).stream()
                .map(this::toAppointmentDto)
                .toList();
    }

    @Transactional
    public void cancelAppointment(Long appointmentId) {
        Patient patient = resolveCurrentPatient();
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));

        if (!appointment.getPatient().getId().equals(patient.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot cancel this appointment");
        }

        if (appointment.getStatus() != Appointment.AppointmentStatus.SCHEDULED
                && appointment.getStatus() != Appointment.AppointmentStatus.CONFIRMED) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only scheduled or confirmed appointments can be cancelled");
        }

        appointment.setStatus(Appointment.AppointmentStatus.CANCELLED);
        appointmentRepository.save(appointment);
    }

    private Patient resolveCurrentPatient() {
        String email = SecurityUtil.requireAuthenticatedEmail();
        User user = userRepository.findByEmailAndIsActiveTrue(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));

        if (user.getRole() != User.UserRole.PATIENT) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Patient role required");
        }

        return patientRepository.findByUser_Id(user.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Patient profile is missing; please contact support"));
    }

    private void validateAgainstDoctorAvailability(Long doctorId, LocalDate date, LocalTime time) {
        DoctorAvailability.DayOfWeek day;
        try {
            day = DoctorAvailability.DayOfWeek.valueOf(date.getDayOfWeek().name());
        } catch (IllegalArgumentException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid appointment day");
        }

        List<DoctorAvailability> slots = doctorAvailabilityRepository.findByDoctor_Id(doctorId).stream()
                .filter(s -> Boolean.TRUE.equals(s.getIsAvailable()))
                .filter(s -> s.getDayOfWeek() == day)
                .toList();

        if (slots.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Doctor has no availability on this day of week");
        }

        boolean withinWindow = slots.stream().anyMatch(s ->
                !time.isBefore(s.getStartTime()) && !time.isAfter(s.getEndTime()));

        if (!withinWindow) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Requested time is outside the doctor's availability window");
        }

        LocalDateTime slotStart = LocalDateTime.of(date, time);
        if (slotStart.isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot book an appointment in the past");
        }
    }

    private DoctorPublicDto toDoctorPublicDto(Doctor doctor) {
        return new DoctorPublicDto(
                doctor.getId(),
                doctor.getUser().getName(),
                doctor.getSpecialty().getId(),
                doctor.getSpecialty().getName(),
                doctor.getBio(),
                doctor.getExperienceYears(),
                doctor.getConsultationFee(),
                doctor.getIsAvailable()
        );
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
