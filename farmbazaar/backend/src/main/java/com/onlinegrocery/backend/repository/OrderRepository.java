package com.onlinegrocery.backend.repository;

import com.onlinegrocery.backend.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<OrderItem, Long> {
}