package com.onlinegrocery.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "crops")
public class Crop {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String cropName;
    private String farmerName;
    private String village;
    private String district;
    private double quantityKg;
    private double pricePerKg;
    private String imageUrl;
    private String upiId;

    public Crop() {}

    public Crop(String cropName, String farmerName, String village, String district, double quantityKg, double pricePerKg, String imageUrl, String upiId) {
        this.cropName = cropName;
        this.farmerName = farmerName;
        this.village = village;
        this.district = district;
        this.quantityKg = quantityKg;
        this.pricePerKg = pricePerKg;
        this.imageUrl = imageUrl;
        this.upiId = upiId;
    }

    public Crop(String cropName, String farmerName, String village, String district, double quantityKg, double pricePerKg, String imageUrl) {
        this(cropName, farmerName, village, district, quantityKg, pricePerKg, imageUrl, "");
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCropName() { return cropName; }
    public void setCropName(String cropName) { this.cropName = cropName; }
    public String getFarmerName() { return farmerName; }
    public void setFarmerName(String farmerName) { this.farmerName = farmerName; }
    public String getVillage() { return village; }
    public void setVillage(String village) { this.village = village; }
    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }
    public double getQuantityKg() { return quantityKg; }
    public void setQuantityKg(double quantityKg) { this.quantityKg = quantityKg; }
    public double getPricePerKg() { return pricePerKg; }
    public void setPricePerKg(double pricePerKg) { this.pricePerKg = pricePerKg; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getUpiId() { return upiId; }
    public void setUpiId(String upiId) { this.upiId = upiId; }
}