package com.duchoa.example05.service.impl;

import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.duchoa.example05.entity.BookingCart;
import com.duchoa.example05.entity.BookingItem;
import com.duchoa.example05.entity.BookingOrder;
import com.duchoa.example05.entity.BookingOrderItem;
import com.duchoa.example05.entity.Payment;
import com.duchoa.example05.entity.Workshop;
import com.duchoa.example05.exceptions.APIException;
import com.duchoa.example05.exceptions.ResourceNofFoundException;
import com.duchoa.example05.payloads.BookingOrderDTO;
import com.duchoa.example05.payloads.BookingOrderItemDTO;
import com.duchoa.example05.payloads.BookingOrderResponse;
import com.duchoa.example05.repository.BookingItemRepo;
import com.duchoa.example05.repository.BookingCartRepo;
import com.duchoa.example05.repository.BookingOrderItemRepo;
import com.duchoa.example05.repository.BookingOrderRepo;
import com.duchoa.example05.repository.PaymentRepo;
import com.duchoa.example05.repository.UserRepo;
import com.duchoa.example05.service.BookingCartService;
import com.duchoa.example05.service.BookingOrderService;
import com.duchoa.example05.service.UserService;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Transactional
@Service
public class BookingOrderServiceImpl implements BookingOrderService {
    private UserRepo userRepo;
    private BookingCartRepo cartRepo;
    private BookingOrderRepo orderRepo;
    private PaymentRepo paymentRepo;
    private BookingOrderItemRepo orderItemRepo;
    private BookingItemRepo cartItemRepo;
    private UserService userService;
    private BookingCartService cartService;
    private ModelMapper modelMapper;

    public BookingOrderServiceImpl(UserRepo userRepo, BookingCartRepo cartRepo, BookingOrderRepo orderRepo, PaymentRepo paymentRepo, BookingOrderItemRepo orderItemRepo, BookingItemRepo cartItemRepo, UserService userService, BookingCartService cartService, ModelMapper modelMapper) {
        this.userRepo = userRepo;
        this.cartRepo = cartRepo;
        this.orderRepo = orderRepo;
        this.paymentRepo = paymentRepo;
        this.orderItemRepo = orderItemRepo;
        this.cartItemRepo = cartItemRepo;
        this.userService = userService;
        this.cartService = cartService;
        this.modelMapper = modelMapper;
    }

    @Override
    public BookingOrderDTO placeOrder(String email, Long cartId, String paymentMethod) {
        BookingCart cart = cartRepo.findCartByEmailAndCartId(email, cartId);

        if(cart == null) {
            throw new ResourceNofFoundException("BookingCart", "Cart Id", cartId);
        }

        BookingOrder order = new BookingOrder();

        order.setEmail(email);
        order.setOrderDate(LocalDate.now());

        order.setTotalAmount(cart.getTotalPrice());

        order.setOrderStatus("Order Accepted");

        Payment payment = new Payment();
        payment.setBookingOrder(order);
        payment.setPaymentMethod(paymentMethod);

        payment = paymentRepo.save(payment);

        order.setPayment(payment);

        BookingOrder savedOrder = orderRepo.save(order);

        List<BookingItem> cartItems = cart.getBookingItems();

        if(cartItems.isEmpty()) {
            throw new APIException("Cart is empty");
        }

        List<BookingOrderItem> orderItems = new ArrayList<>();

        for(BookingItem cartItem : cartItems) {
            BookingOrderItem orderItem = new BookingOrderItem();

            orderItem.setWorkshop(cartItem.getWorkshop());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setDiscount(cartItem.getDiscount());
            orderItem.setOrderProductPrice(cartItem.getProductPrice());
            orderItem.setBookingOrder(savedOrder);

            orderItems.add(orderItem);
        }

        orderItems = orderItemRepo.saveAll(orderItems);

        cart.getBookingItems().forEach(item -> {
            int quantity = item.getQuantity();

            Workshop workshop = item.getWorkshop();

            cartService.deleteWorkshopFromCart(cartId, item.getWorkshop().getWorkshopId());

            workshop.setQuantity(workshop.getQuantity() - quantity);
        });

        BookingOrderDTO orderDTO = modelMapper.map(savedOrder, BookingOrderDTO.class);

        orderItems.forEach(item -> {
            orderDTO.getOrderItems().add(modelMapper.map(item, BookingOrderItemDTO.class));
        });

        return orderDTO;
    }

    @Override
    public BookingOrderDTO getOrder(String emailId, Long orderId) {
        BookingOrder order = orderRepo.findOrderByEmailAndOrderId(emailId, orderId);

        if(order == null) {
            throw new ResourceNofFoundException("BookingOrder", "Order Id", orderId);
        }

        return modelMapper.map(order, BookingOrderDTO.class);
    }

    @Override
    public List<BookingOrderDTO> getOrdersByUser(String emailId) {
        List<BookingOrder> orders = orderRepo.findAllByEmail(emailId);

        List<BookingOrderDTO> orderDTOS = orders.stream().map(order -> modelMapper.map(order, BookingOrderDTO.class)).toList();

        if(orderDTOS.isEmpty()) {
            throw new APIException("No orders placed yet by the user with email: " + emailId);
        }

        return orderDTOS;
    }

    @Override
    public BookingOrderResponse getAllOrders(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<BookingOrder> pageOrders = orderRepo.findAll(pageDetails);

        List<BookingOrder> orders = pageOrders.getContent();

        List<BookingOrderDTO> orderDTOS = orders.stream().map(order -> modelMapper.map(order, BookingOrderDTO.class)).toList();

        if(orderDTOS.isEmpty()) {
            throw new APIException("No orders placed yet by any user");
        }

        BookingOrderResponse orderResponse = new BookingOrderResponse();

        orderResponse.setContent(orderDTOS);
        orderResponse.setPageNumber(pageOrders.getNumber());
        orderResponse.setPageSize(pageOrders.getSize());
        orderResponse.setTotalElements(pageOrders.getTotalElements());
        orderResponse.setTotalPages(pageOrders.getTotalPages());
        orderResponse.setLastPage(pageOrders.isLast());

        return orderResponse;
    }

    @Override
    public BookingOrderDTO updateOrder(String emailId, Long orderId, String orderStatus) {
       BookingOrder order = orderRepo.findOrderByEmailAndOrderId(emailId, orderId);

         if(order == null) {
              throw new ResourceNofFoundException("BookingOrder", "Order Id", orderId);
         }

        order.setOrderStatus(orderStatus);
         return modelMapper.map(order, BookingOrderDTO.class);
    }
}
