package com.ahnaf.internshiptracker;

import com.ahnaf.internshiptracker.controller.InternshipApplicationController;
import com.ahnaf.internshiptracker.service.InternshipApplicationService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(InternshipApplicationController.class)
class InternshipApplicationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private InternshipApplicationService service;

    @Test
    void shouldRejectBlankCompanyNameAndPositionTitle() throws Exception {
        String requestBody = """
                {
                  "companyName": "",
                  "positionTitle": ""
                }
                """;

        mockMvc.perform(post("/api/applications")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.companyName")
                        .value("Company name is required"))
                .andExpect(jsonPath("$.positionTitle")
                        .value("Position title is required"));
    }

    @Test
    void shouldAcceptValidApplication() throws Exception {
        String requestBody = """
                {
                  "companyName": "Google",
                  "positionTitle": "Software Engineering Intern",
                  "status": "APPLIED"
                }
                """;

        when(service.createApplication(any()))
                .thenAnswer(invocation -> invocation.getArgument(0));

        mockMvc.perform(post("/api/applications")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk());
    }
}