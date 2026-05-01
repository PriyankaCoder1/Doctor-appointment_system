package com.doctorapp.dto;

import java.math.BigDecimal;

public class DoctorPublicDto {

    private Long id;
    private String name;
    private Long specialtyId;
    private String specialtyName;
    private String bio;
    private Integer experienceYears;
    private BigDecimal consultationFee;
    private Boolean isAvailable;

    public DoctorPublicDto() {}

    public DoctorPublicDto(Long id, String name, Long specialtyId, String specialtyName,
                           String bio, Integer experienceYears, BigDecimal consultationFee, Boolean isAvailable) {
        this.id = id;
        this.name = name;
        this.specialtyId = specialtyId;
        this.specialtyName = specialtyName;
        this.bio = bio;
        this.experienceYears = experienceYears;
        this.consultationFee = consultationFee;
        this.isAvailable = isAvailable;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getSpecialtyId() {
        return specialtyId;
    }

    public void setSpecialtyId(Long specialtyId) {
        this.specialtyId = specialtyId;
    }

    public String getSpecialtyName() {
        return specialtyName;
    }

    public void setSpecialtyName(String specialtyName) {
        this.specialtyName = specialtyName;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public Integer getExperienceYears() {
        return experienceYears;
    }

    public void setExperienceYears(Integer experienceYears) {
        this.experienceYears = experienceYears;
    }

    public BigDecimal getConsultationFee() {
        return consultationFee;
    }

    public void setConsultationFee(BigDecimal consultationFee) {
        this.consultationFee = consultationFee;
    }

    public Boolean getIsAvailable() {
        return isAvailable;
    }

    public void setIsAvailable(Boolean isAvailable) {
        this.isAvailable = isAvailable;
    }
}
