package com.DevOps.student_course_management_maven.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

/**
 * Sends structured logs to OpenObserve.
 * All credentials externalized to application.properties / environment
 * variables.
 */
@Service
public class OpenObserveLogService {

        private static final Logger log = LoggerFactory.getLogger(OpenObserveLogService.class);

        private final RestTemplate restTemplate = new RestTemplate();

        @Value("${openobserve.url:http://localhost:5080/api/default/logs/_json}")
        private String url;

        @Value("${openobserve.username:admin@openobserve.ai}")
        private String username;

        @Value("${openobserve.password:}")
        private String password;

        public void sendLog(String level, String message) {
                try {
                        Map<String, Object> logEntry = Map.of(
                                        "level", level,
                                        "job", "student-management",
                                        "app", "spring-boot",
                                        "message", message);

                        HttpHeaders headers = new HttpHeaders();
                        headers.setContentType(MediaType.APPLICATION_JSON);
                        headers.setBasicAuth(username, password);

                        HttpEntity<List<Map<String, Object>>> request = new HttpEntity<>(List.of(logEntry), headers);

                        restTemplate.postForEntity(url, request, String.class);
                } catch (Exception ex) {
                        log.warn("Failed to send log to OpenObserve: {}", ex.getMessage());
                }
        }
}
