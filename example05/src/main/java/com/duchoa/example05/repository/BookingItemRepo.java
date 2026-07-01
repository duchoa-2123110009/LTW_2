package com.duchoa.example05.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import com.duchoa.example05.entity.BookingItem;
import com.duchoa.example05.entity.Workshop;

public interface BookingItemRepo extends JpaRepository<BookingItem, Long> {

    @Query("SELECT ci.workshop FROM BookingItem ci WHERE ci.workshop.workshopId = ?1")
    Workshop findByProductId(Long productId);

    @Query("SELECT ci FROM BookingItem ci WHERE ci.bookingCart.bookingCartId = ?1 AND ci.workshop.workshopId = ?2")
    BookingItem findCartItemByProductIdAndCartId(Long cartId, Long productId);

    @Modifying
    @Query("DELETE FROM BookingItem ci WHERE ci.bookingCart.bookingCartId = ?1 AND ci.workshop.workshopId = ?2")
    void deleteCartItemByProductIdAndCartId(Long cartId, Long productId);
}
