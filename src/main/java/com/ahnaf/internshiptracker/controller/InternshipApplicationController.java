package com.ahnaf.internshiptracker.controller;

import com.ahnaf.internshiptracker.model.InternshipApplication;
import com.ahnaf.internshiptracker.service.InternshipApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class InternshipApplicationController {

    private final InternshipApplicationService service;

    public InternshipApplicationController(
            InternshipApplicationService service) {
        this.service = service;
    }

    @GetMapping
    public List<InternshipApplication> getAllApplications() {
        return service.getAllApplications();
    }

    @GetMapping("/{id}")
    public ResponseEntity<InternshipApplication> getApplicationById(
            @PathVariable Long id) {

        return service.getApplicationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public InternshipApplication createApplication(
            @Valid @RequestBody InternshipApplication application) {

        return service.createApplication(application);
    }

    @PutMapping("/{id}")
    public ResponseEntity<InternshipApplication> updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody InternshipApplication updatedApplication) {

        return service.updateApplication(id, updatedApplication)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(
            @PathVariable Long id) {

        boolean deleted = service.deleteApplication(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}