
package com.campusfix.campusfix.controller;

import com.campusfix.campusfix.entity.Complaint;
import com.campusfix.campusfix.dto.ComplaintRequest;
import com.campusfix.campusfix.dto.ComplaintStatusRequest;
import com.campusfix.campusfix.service.ComplaintService;

import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    // Create complaint for logged-in student
    @PostMapping
    public Complaint createComplaint(
            @Valid @RequestBody ComplaintRequest request,
            Authentication authentication) {

        Complaint complaint = new Complaint();
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());

        return complaintService.addComplaint(
                complaint, authentication.getName());
    }

    // Get all complaints
    @GetMapping
    public List<Complaint> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    // Get all complaints with pagination (Admin)
    @GetMapping("/pages")
    public Page<Complaint> getAllComplaintsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        return complaintService.getAllComplaints(pageable);
    }

    // Search complaints by category
    @GetMapping("/search")
    public List<Complaint> searchByCategory(
            @RequestParam String category) {
        return complaintService.searchByCategory(category);
    }

    // Filter complaints by status
    @GetMapping("/filter")
    public List<Complaint> filterByStatus(
            @RequestParam String status) {
        return complaintService.filterByStatus(status);
    }
    // Search complaints by category and status together
@GetMapping("/search/filter")
public List<Complaint> searchByCategoryAndStatus(
        @RequestParam String category,
        @RequestParam String status) {

    return complaintService.searchByCategoryAndStatus(
            category, status);
}

    // Get complaints of logged-in student
    @GetMapping("/my")
    public List<Complaint> getMyComplaints(
            Authentication authentication) {
        return complaintService.getMyComplaints(
                authentication.getName());
    }

    // Get logged-in student's complaints with pagination
    @GetMapping("/my/pages")
    public Page<Complaint> getMyComplaintsWithPagination(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);
        return complaintService.getMyComplaints(
                authentication.getName(), pageable);
    }

    // Get complaint by ID
    @GetMapping("/{id}")
    public Complaint getComplaintById(@PathVariable Long id) {
        return complaintService.getComplaintById(id);
    }

    // Update complaint status
    @PutMapping("/{id}")
    public Complaint updateComplaintStatus(
            @PathVariable Long id,
            @Valid @RequestBody ComplaintStatusRequest request) {

        return complaintService.updateComplaintStatus(
                id, request.getStatus());
    }

    // Delete complaint
    @DeleteMapping("/{id}")
    public String deleteComplaint(@PathVariable Long id) {
        complaintService.deleteComplaint(id);
        return "Complaint deleted successfully!";
    }
}
