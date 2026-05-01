package com.doctorapp.dto;

import jakarta.validation.Valid;

import java.util.List;

public class ReplaceAvailabilityRequest {

    @Valid
    private List<AvailabilitySlotRequest> slots;

    public List<AvailabilitySlotRequest> getSlots() {
        return slots;
    }

    public void setSlots(List<AvailabilitySlotRequest> slots) {
        this.slots = slots;
    }
}
