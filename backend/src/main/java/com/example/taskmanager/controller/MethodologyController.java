package com.example.taskmanager.controller;

import com.example.taskmanager.model.Methodology;
import com.example.taskmanager.service.MethodologyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/methodologies")
@CrossOrigin(origins = "*")
public class MethodologyController {

    private final MethodologyService methodologyService;

    public MethodologyController(MethodologyService methodologyService) {
        this.methodologyService = methodologyService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllMethodologies() {
        Map<String, Object> response = new HashMap<>();
        
        for (Methodology methodology : Methodology.values()) {
            Map<String, Object> methodologyInfo = new HashMap<>();
            methodologyInfo.put("name", methodology.getDisplayName());
            methodologyInfo.put("description", methodologyService.getMethodologyDescription(methodology));
            methodologyInfo.put("practices", methodologyService.getMethodologyPractices(methodology));
            
            response.put(methodology.name(), methodologyInfo);
        }
        
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{methodology}")
    public ResponseEntity<Map<String, Object>> getMethodologyInfo(@PathVariable String methodology) {
        try {
            Methodology methodologyEnum = Methodology.valueOf(methodology.toUpperCase());
            
            Map<String, Object> response = new HashMap<>();
            response.put("name", methodologyEnum.getDisplayName());
            response.put("description", methodologyService.getMethodologyDescription(methodologyEnum));
            response.put("practices", methodologyService.getMethodologyPractices(methodologyEnum));
            
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
