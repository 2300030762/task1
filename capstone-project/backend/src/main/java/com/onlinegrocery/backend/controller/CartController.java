package com.onlinegrocery.backend.controller;

import com.onlinegrocery.backend.model.CartItem;
import com.onlinegrocery.backend.service.CartService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping("/{deviceId}")
    public List<CartItem> getCart(@PathVariable String deviceId) {
        return cartService.getCart(deviceId);
    }

    @PostMapping
    public CartItem addToCart(@RequestBody CartItem item) {
        return cartService.addToCart(item);
    }

    @PutMapping("/{id}")
    public CartItem updateQty(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        return cartService.updateQty(id, body.get("cartQty"));
    }

    @DeleteMapping("/{id}")
    public String deleteItem(@PathVariable Long id) {
        cartService.deleteItem(id);
        return "Removed from cart";
    }

    @DeleteMapping("/device/{deviceId}")
    public String clearCart(@PathVariable String deviceId) {
        cartService.clearCart(deviceId);
        return "Cart cleared";
    }
}