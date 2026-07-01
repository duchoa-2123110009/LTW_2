# Workshop Pottery Booking System — Design Spec

## Overview

Convert the existing e-commerce system into a workshop pottery booking platform across all 3 projects:

- **`D:\example05`** — Spring Boot backend
- **`D:\AdminManager\myadminapp`** — react-admin (admin panel)
- **`D:\Frontend_Java`** — React + Redux (customer-facing)

---

## 1. Entities (Backend)

### Renamed entities (keep existing files, rename classes & table names):

| Old (e-commerce) | New (workshop booking) | Table |
|---|---|---|
| `Product` | `Workshop` | `workshops` |
| `Category` | `WorkshopType` | `workshop_types` |
| `Cart` | `BookingCart` | `booking_carts` |
| `CartItem` | `BookingItem` | `booking_items` |
| `Order` | `BookingOrder` | `booking_orders` |
| `OrderItem` | `BookingOrderItem` | `booking_order_items` |
| `Payment` | `Payment` | `payments` |
| `User` | `User` | `users` |
| `Role` | `Role` | `roles` |
| `Address` | `Address` | `addresses` |

### Workshop (was Product)

| Field | Type | Notes |
|---|---|---|
| workshopId | Long | PK, auto |
| workshopName | String | |
| image | String | |
| description | String | |
| price | Double | |
| discount | Double | |
| specialPrice | Double | |
| quantity | Integer | Unchanged, but not critical |
| maxParticipants | Integer | Max people per session |
| duration | Integer | Duration in minutes |
| instructor | String | Instructor name |
| workshopType | WorkshopType | M2O → workshop_type_id |
| schedule | LocalDateTime | Specific date/time of session |
| cartItems | List<BookingItem> | O2M |
| orderItems | List<BookingOrderItem> | O2M |

### WorkshopType (was Category)

| Field | Type |
|---|---|
| workshopTypeId | Long |
| workshopTypeName | String |
| workshops | List<Workshop> |

### BookingCart (was Cart)

| Field | Type |
|---|---|
| bookingCartId | Long |
| user | User |
| totalPrice | Double |
| items | List<BookingItem> |

### BookingItem (was CartItem)

| Field | Type |
|---|---|
| bookingItemId | Long |
| cart | BookingCart |
| workshop | Workshop |
| quantity | Integer (số người) |
| discount | Double |
| specialPrice | Double |

### BookingOrder (was Order)

| Field | Type |
|---|---|
| bookingOrderId | Long |
| email | String |
| orderItems | List<BookingOrderItem> |
| orderDate | LocalDate |
| totalAmount | Double |
| discountAmount | Double |
| payment | Payment |
| status | String (CONFIRMED, CANCELLED, COMPLETED) |

### BookingOrderItem (was OrderItem)

| Field | Type |
|---|---|
| bookingOrderItemId | Long |
| workshop | Workshop |
| quantity | Integer |
| discount | Double |
| specialPrice | Double |

---

## 2. API Endpoints

### Public (no auth needed for GET)

| Old | New |
|---|---|
| `/api/public/products` | `/api/public/workshops` |
| `/api/public/products/{id}` | `/api/public/workshops/{id}` |
| `/api/public/products/keyword/{keyword}` | `/api/public/workshops/keyword/{keyword}` |
| `/api/public/categories` | `/api/public/workshop-types` |
| `/api/public/categories/{id}` | `/api/public/workshop-types/{id}` |
| `/api/public/categories/{id}/products` | `/api/public/workshop-types/{id}/workshops` |
| `/api/public/products/image/{name}` | `/api/public/workshops/image/{name}` |
| `/api/public/cart/**` | `/api/public/booking-cart/**` |
| `/api/public/users/**` | `/api/public/users/**` (unchanged) |

### Admin (requires ADMIN role)

| Old | New |
|---|---|
| `/api/admin/categories` | `/api/admin/workshop-types` |
| `/api/admin/categories/{id}` | `/api/admin/workshop-types/{id}` |
| `/api/admin/products` | `/api/admin/workshops` |
| `/api/admin/products/{id}` | `/api/admin/workshops/{id}` |
| `/api/admin/categories/{id}/products` | `/api/admin/workshop-types/{id}/workshops` |
| `/api/admin/orders` | `/api/admin/booking-orders` |
| `/api/admin/orders/{id}` | `/api/admin/booking-orders/{id}` |

### Auth (unchanged)

| Endpoint | Notes |
|---|---|
| `/api/login` | Unchanged |
| `/api/register` | Unchanged |

---

## 3. Admin Frontend (`D:\AdminManager\myadminapp`)

### Navigation bar

- **Workshop Types** (quản lý loại workshop)
- **Workshops** (quản lý lịch workshop cụ thể)
- **Booking Orders** (quản lý đơn đặt lịch)
- **Users** (giữ nguyên)

### Pages

#### WorkshopTypeList / WorkshopTypeCreate / WorkshopTypeEdit
Giữ nguyên giao diện Category cũ, chỉ đổi label.

#### WorkshopList / WorkshopCreate / WorkshopEdit
- List: workshopId, workshopName, workshopType, instructor, schedule, price, maxParticipants
- Create: form với các field cần thiết
- Edit: tương tự

#### BookingOrderList / BookingOrderShow
- List: bookingOrderId, email, workshop, quantity, totalAmount, status, orderDate
- Show: chi tiết đơn + các workshop đã đặt

---

## 4. Customer Frontend (`D:\Frontend_Java`)

### Pages to change

- **HomePage** → Hiển thị workshop theo loại (thay vì sản phẩm)
- **ProductDetail** → WorkshopDetail (hiển thị schedule, instructor, maxParticipants, duration)
- **Cart** → BookingCart (hiển thị workshop + số người + ngày)
- **Checkout** → Giữ nguyên luồng, đổi label
- **Orders** → BookingHistory (lịch sử đặt lịch)

---

## 5. Relationships

```
WorkshopType 1──N Workshop
                  Workshop 1──N BookingItem
                  Workshop 1──N BookingOrderItem
BookingCart 1──N BookingItem
BookingOrder 1──N BookingOrderItem
```

---

## 6. Implementation Order

1. Backend: rename entities & tables (Product→Workshop, Category→WorkshopType, etc.)
2. Backend: update repositories, services, controllers with new endpoints
3. Backend: update SecurityConfig PUBLIC_URLS/ADMIN_URLS patterns
4. Admin Frontend: update Resources, dataProvider, components
5. Customer Frontend: update pages, API calls, labels
6. Test: admin can CRUD workshop types & workshops
7. Test: customer can browse workshops, add to cart, checkout
