package com.onlinegrocery.backend.service;

import com.onlinegrocery.backend.model.CartItem;
import com.onlinegrocery.backend.repository.CartItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CartService {

    private final CartItemRepository cartRepo;

    public CartService(CartItemRepository cartRepo) {
        this.cartRepo = cartRepo;
    }

    public List<CartItem> getCart(String deviceId) {
        return cartRepo.findByDeviceId(deviceId);
    }

    public CartItem addToCart(CartItem item) {
        return cartRepo.findByDeviceIdAndCropId(item.getDeviceId(), item.getCropId())
            .map(existing -> {
                existing.setCartQty(existing.getCartQty() + 1);
                return cartRepo.save(existing);
            })
            .orElseGet(() -> {
                item.setId(null);
                if (item.getCartQty() <= 0) item.setCartQty(1);
                return cartRepo.save(item);
            });
    }

    public CartItem updateQty(Long id, int qty) {
        CartItem item = cartRepo.findById(id).orElseThrow();
        item.setCartQty(qty);
        return cartRepo.save(item);
    }

    public void deleteItem(Long id) {
        cartRepo.deleteById(id);
    }

    @Transactional
    public void clearCart(String deviceId) {
        cartRepo.deleteByDeviceId(deviceId);
    }
}