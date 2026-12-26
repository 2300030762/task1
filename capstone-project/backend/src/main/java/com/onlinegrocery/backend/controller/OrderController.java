package com.onlinegrocery.backend.controller;

import com.onlinegrocery.backend.model.OrderItem;
import com.onlinegrocery.backend.repository.OrderRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderRepository orderRepository;

    public OrderController(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @GetMapping
    public List<OrderItem> getAllOrders() {
        return orderRepository.findAll();
    }

    @PostMapping
    public OrderItem createOrder(@RequestBody OrderItem order) {
        return orderRepository.save(order);
    }
    @PutMapping("/{id}/status")
public OrderItem updateStatus(@PathVariable Long id, @RequestBody OrderItem updated) {
    OrderItem order = orderRepository.findById(id).orElseThrow();
    order.setStatus(updated.getStatus());
    return orderRepository.save(order);
}
}