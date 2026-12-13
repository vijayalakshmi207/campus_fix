
package com.campusfix.campusfix.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.campusfix.campusfix.entity.Complaint;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    // Find complaints belonging to a particular student
    List<Complaint> findByUserEmail(String email);

    // Find student complaints with pagination
    Page<Complaint> findByUserEmail(String email, Pageable pageable);

    // Search complaints by category
    List<Complaint> findByCategoryIgnoreCase(String category);

    // Filter complaints by status
    List<Complaint> findByStatusIgnoreCase(String status);

    // Search complaints by category with pagination
    Page<Complaint> findByCategoryIgnoreCase(String category, Pageable pageable);

    // Filter complaints by status with pagination
    Page<Complaint> findByStatusIgnoreCase(String status, Pageable pageable);
    // Search complaints by category and status together
List<Complaint> findByCategoryIgnoreCaseAndStatusIgnoreCase(
        String category, String status);
}
