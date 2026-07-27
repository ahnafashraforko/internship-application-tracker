package com.ahnaf.internshiptracker.repository;

import com.ahnaf.internshiptracker.model.InternshipApplication;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InternshipApplicationRepository
        extends JpaRepository<InternshipApplication, Long> {
}
