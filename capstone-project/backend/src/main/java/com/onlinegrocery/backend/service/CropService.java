package com.onlinegrocery.backend.service;

import com.onlinegrocery.backend.model.Crop;
import com.onlinegrocery.backend.repository.CropRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CropService {

    private final CropRepository cropRepository;

    public CropService(CropRepository cropRepository) {
        this.cropRepository = cropRepository;
    }

    public List<Crop> getAllCrops() {
        return cropRepository.findAll();
    }

    public Crop addCrop(Crop crop) {
        return cropRepository.save(crop);
    }

    public Crop updateCrop(Long id, Crop updatedCrop) {
        Crop existingCrop = cropRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Crop not found with id: " + id));

        existingCrop.setCropName(updatedCrop.getCropName());
        existingCrop.setFarmerName(updatedCrop.getFarmerName());
        existingCrop.setVillage(updatedCrop.getVillage());
        existingCrop.setDistrict(updatedCrop.getDistrict());
        existingCrop.setQuantityKg(updatedCrop.getQuantityKg());
        existingCrop.setPricePerKg(updatedCrop.getPricePerKg());
        existingCrop.setImageUrl(updatedCrop.getImageUrl());

        return cropRepository.save(existingCrop);
    }

    public void deleteCrop(Long id) {
        cropRepository.deleteById(id);
    }
}