package com.onlinegrocery.backend.controller;

import com.onlinegrocery.backend.model.Crop;
import com.onlinegrocery.backend.service.CropService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/crops")
@CrossOrigin(origins = "*")
public class CropController {

    private final CropService cropService;

    public CropController(CropService cropService) {
        this.cropService = cropService;
    }

    @GetMapping
    public List<Crop> getAllCrops() {
        return cropService.getAllCrops();
    }

    @PostMapping
    public ResponseEntity<Crop> addCrop(@Valid @RequestBody Crop crop) {
        Crop savedCrop = cropService.addCrop(crop);
        return new ResponseEntity<>(savedCrop, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public Crop updateCrop(@PathVariable Long id, @Valid @RequestBody Crop crop) {
        return cropService.updateCrop(id, crop);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCrop(@PathVariable Long id) {
        cropService.deleteCrop(id);
        return ResponseEntity.ok("Crop deleted successfully");
    }
}