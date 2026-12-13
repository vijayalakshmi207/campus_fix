
package com.campusfix.campusfix.service;

import org.springframework.stereotype.Service;
import com.campusfix.campusfix.entity.Complaint;
import com.campusfix.campusfix.entity.AppUser;
import com.campusfix.campusfix.exception.ResourceNotFoundException;
import com.campusfix.campusfix.repository.ComplaintRepository;
import com.campusfix.campusfix.repository.UserRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository repository;
    private final UserRepository userRepository;

    public ComplaintService(
            ComplaintRepository repository,
            UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    // Create complaint for logged-in student
    public Complaint addComplaint(Complaint complaint, String email) {

        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        complaint.setUser(user);
        complaint.setStatus("PENDING");

        return repository.save(complaint);
    }

    // Get all complaints
    public List<Complaint> getAllComplaints() {
        return repository.findAll();
    }

    // Get complaints belonging to logged-in student
    public List<Complaint> getMyComplaints(String email) {
        return repository.findByUserEmail(email);
    }

    // Get all complaints with pagination
    public Page<Complaint> getAllComplaints(Pageable pageable) {
        return repository.findAll(pageable);
    }

    // Get student complaints with pagination
    public Page<Complaint> getMyComplaints(String email, Pageable pageable) {
        return repository.findByUserEmail(email, pageable);
    }

    // Search complaints by category
    public List<Complaint> searchByCategory(String category) {
        return repository.findByCategoryIgnoreCase(category);
    }

    // Filter complaints by status
    public List<Complaint> filterByStatus(String status) {
        return repository.findByStatusIgnoreCase(status);
    }

    // Search complaints by category with pagination
    public Page<Complaint> searchByCategory(
            String category, Pageable pageable) {
        return repository.findByCategoryIgnoreCase(category, pageable);
    }

    // Filter complaints by status with pagination
    public Page<Complaint> filterByStatus(
            String status, Pageable pageable) {
        return repository.findByStatusIgnoreCase(status, pageable);
    }

    // Search complaints by category and status together
    public List<Complaint> searchByCategoryAndStatus(
            String category, String status) {
        return repository.findByCategoryIgnoreCaseAndStatusIgnoreCase(
                category, status);
    }

    // Get complaint by ID
    public Complaint getComplaintById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Complaint not found with ID: " + id));
    }

    // Update complaint status
    public Complaint updateComplaintStatus(Long id, String status) {

        Complaint complaint = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Complaint not found with ID: " + id));

        complaint.setStatus(status);

        return repository.save(complaint);
    }

    // Delete complaint
    public void deleteComplaint(Long id) {

        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException(
                    "Complaint not found with ID: " + id);
        }

        repository.deleteById(id);
    }
}
