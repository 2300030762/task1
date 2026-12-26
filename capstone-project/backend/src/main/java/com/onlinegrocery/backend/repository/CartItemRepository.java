package com.onlinegrocery.backend.repository;

import com.onlinegrocery.backend.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByDeviceId(String deviceId);
    Optional<CartItem> findByDeviceIdAndCropId(String deviceId, Long cropId);
    void deleteByDeviceId(String deviceId);
}