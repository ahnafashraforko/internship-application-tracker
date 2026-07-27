package com.ahnaf.internshiptracker.service;

import com.ahnaf.internshiptracker.model.InternshipApplication;
import com.ahnaf.internshiptracker.repository.InternshipApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class InternshipApplicationService {

    private final InternshipApplicationRepository repository;

    public InternshipApplicationService(
            InternshipApplicationRepository repository) {
        this.repository = repository;
    }

    public List<InternshipApplication> getAllApplications() {
        return repository.findAll();
    }

    public Optional<InternshipApplication> getApplicationById(Long id) {
        return repository.findById(id);
    }

    public InternshipApplication createApplication(
            InternshipApplication application) {
        return repository.save(application);
    }
}
