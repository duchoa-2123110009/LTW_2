# Workshop Pottery Booking — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) to implement this plan task-by-task.
> Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert e-commerce system into workshop pottery booking platform across backend + 2 frontends.

**Architecture:** Rename all e-commerce entities (Product→Workshop, Category→WorkshopType, Cart→BookingCart, Order→BookingOrder) throughout all 3 projects, update API URLs, and relabel the UI.

**Tech Stack:** Spring Boot 3.5 (Java 21), React-admin 5 (TypeScript), React 19 (JavaScript)

## Global Constraints

- All 3 projects must remain independently runnable
- Field names in JSON responses follow Java getter naming (e.g., `getWorkshopName()` → `"workshopName"`)
- Backend entity/table names change: Product→Workshop, Category→WorkshopType, Cart→BookingCart, CartItem→BookingItem, Order→BookingOrder, OrderItem→BookingOrderItem
- API URL paths change correspondingly: `/api/public/products` → `/api/public/workshops`, etc.
- Login/register/auth endpoints stay unchanged
- User/Address/Role/Payment entities unchanged (except for relationship fields)
- Admin user seed: `admin@email.com` / `admin` (already in code)

---

## File Structure

### Backend (D:\example05) — Entity renames

| Old path → New path | Changes summary |
|---|---|
| `entity/Product.java` → `entity/Workshop.java` | Class rename, fields rename: productId→workshopId, productName→workshopName, etc. Add new fields: schedule, maxParticipants, duration, instructor |
| `entity/Category.java` → `entity/WorkshopType.java` | Class rename, fields: categoryId→workshopTypeId, categoryName→workshopTypeName |
| `entity/Cart.java` → `entity/BookingCart.java` | Class rename, table `booking_carts` |
| `entity/CartItem.java` → `entity/BookingItem.java` | Class rename, table `booking_items` |
| `entity/Order.java` → `entity/BookingOrder.java` | Class rename, table `booking_orders` |
| `entity/OrderItem.java` → `entity/BookingOrderItem.java` | Class rename, table `booking_order_items` |
| `repository/ProductRepo.java` → `repository/WorkshopRepo.java` | |
| `repository/CategoryRepo.java` → `repository/WorkshopTypeRepo.java` | |
| `repository/CartRepo.java` → `repository/BookingCartRepo.java` | |
| `repository/CartItemRepo.java` → `repository/BookingItemRepo.java` | |
| `repository/OrderRepo.java` → `repository/BookingOrderRepo.java` | |
| `repository/OrderItemRepo.java` → `repository/BookingOrderItemRepo.java` | |
| `payloads/ProductDTO.java` → `payloads/WorkshopDTO.java` | |
| `payloads/ProductResponse.java` → `payloads/WorkshopResponse.java` | |
| `payloads/CategoryDTO.java` → `payloads/WorkshopTypeDTO.java` | |
| `payloads/CategoryResponse.java` → `payloads/WorkshopTypeResponse.java` | |
| `payloads/CartDTO.java` → `payloads/BookingCartDTO.java` | |
| `payloads/CartItemDTO.java` → `payloads/BookingItemDTO.java` | |
| `payloads/OrderDTO.java` → `payloads/BookingOrderDTO.java` | |
| `payloads/OrderItemDTO.java` → `payloads/BookingOrderItemDTO.java` | |
| `payloads/OrderResponse.java` → `payloads/BookingOrderResponse.java` | |
| `service/ProductService.java` → `service/WorkshopService.java` | |
| `service/CategoryService.java` → `service/WorkshopTypeService.java` | |
| `service/CartService.java` → `service/BookingCartService.java` | |
| `service/OrderService.java` → `service/BookingOrderService.java` | |
| `service/impl/ProductServiceImpl.java` → `service/impl/WorkshopServiceImpl.java` | |
| `service/impl/CategoryServiceImp.java` → `service/impl/WorkshopTypeServiceImpl.java` | |
| `service/impl/CartServiceImpl.java` → `service/impl/BookingCartServiceImpl.java` | |
| `service/impl/OrderServiceImpl.java` → `service/impl/BookingOrderServiceImpl.java` | |
| `controller/ProductController.java` → `controller/WorkshopController.java` | API URLs change |
| `controller/CategoryController.java` → `controller/WorkshopTypeController.java` | |
| `controller/CartController.java` → `controller/BookingCartController.java` | |
| `controller/OrderController.java` → `controller/BookingOrderController.java` | |

### Backend — Files modified in-place (no rename)

| File | Changes |
|---|---|
| `entity/User.java` | `Cart cart` → `BookingCart bookingCart` |
| `entity/Payment.java` | `Order order` → `BookingOrder bookingOrder` |
| `config/AppConstants.java` | Sort constants, table references |
| `config/SecurityConfig.java` | CORS headers? no change needed |
| `config/WebConfig.java` | Image URL pattern change if needed |
| `config/ModelMapperConfig.java` | Import path updates |
| `service/impl/UserServiceImpl.java` | `Cart` → `BookingCart` references |
| `service/impl/FileServiceImpl.java` | `Product` → `Workshop` references |
| `Example05Application.java` | `Cart` → `BookingCart` seed |
| `payloads/UserDTO.java` | `CartDTO` → `BookingCartDTO` |
| `payloads/PaymentDTO.java` | `OrderDTO` → `BookingOrderDTO` |

### Admin Frontend (D:\AdminManager\myadminapp\src)

| File | Changes |
|---|---|
| `App.tsx` | Resource names: categories→workshop-types, products→workshops, carts→booking-orders |
| `dataProvider.ts` | All API URLs, field mappings (productId→workshopId, etc.) |
| `authProvider.ts` | Minor URL updates if needed |
| `component/Product.tsx` → `component/Workshop.tsx` | Component rename, labels |
| `component/Category.tsx` → `component/WorkshopType.tsx` | Component rename, labels |
| `component/Cart.tsx` → `component/BookingOrder.tsx` | Component rename, labels |
| `component/ProductImageUpdate.tsx` | URL update |

### Customer Frontend (D:\Frontend_Java\src)

| File | Changes |
|---|---|
| Multiple page files | Rename Product→Workshop, Category→WorkshopType, Cart→BookingCart, Order→BookingOrder |
| API URLs throughout | Update to new endpoint paths |

---

## Task Breakdown

### Task 1: Backend Entities + Repositories + DTOs

**Files (35):** All entity, repository, and payload files in the rename table above.

This task renames 6 entity classes, 6 repository interfaces, and 11 DTOs — updating ALL internal references between them and adding new Workshop fields (schedule, maxParticipants, duration, instructor).

**Produces:** All entity, repo, and DTO files renamed and compilable.

---

### Task 2: Backend Services + Controllers + Config

**Files (20+):** All service interfaces, implementations, controllers, config files, and remaining files that reference the renamed classes.

This task updates all service/controller code to use the new entity/DTO names, updates API endpoint URL patterns, and keeps the seed data working.

**Produces:** Backend compiles and runs with new entity names and API endpoints.

---

### Task 3: Admin Frontend (react-admin)

**Files (9):** App.tsx, dataProvider.ts, authProvider.ts, 4 component files, ProductImageUpdate, MyDocument, PDFButton.

This task renames components, updates dataProvider API URLs and field mappings, and relabels all UI text from e-commerce to workshop booking terminology.

**Produces:** Admin panel accessible at localhost:5173 with workshop booking UI.

---

### Task 4: Customer Frontend (Frontend_Java)

**Files (20):** All JS/JSX files that reference old entity names.

This task renames all page components, updates API URLs, and relabels UI text.

**Produces:** Customer frontend accessible at localhost:3000 with workshop booking UI.

---

## How to Implement Each Task

Each task MUST follow this pattern:

1. Read ALL files listed before editing
2. Make changes (rename classes, update imports, update references)
3. Compile/type-check to verify
4. Report results

### Rename approach

For Java files: rename the file AND the class name. Use `git mv` or OS-level rename + edit. Then update all import statements in other files.

For JS/TS files: rename the file AND component names. Update all import/export statements.

### New Workshop fields to add (Task 1)

Add to `Workshop.java` (was `Product.java`):
```java
private LocalDateTime schedule;
private Integer maxParticipants;
private Integer duration; // minutes
private String instructor;
```

Remove `cartItems` and `orderItems` fields (clean slate) — or keep if the relationships are still needed. Keep them for now — BookingItem still references Workshop, BookingOrderItem still references Workshop.

---

## Execution Order

**Parallel-safe tasks:** Task 3 (Admin Frontend) and Task 4 (Customer Frontend) can run in parallel with each other.

**Dependency:** Task 1 must complete before Task 2 (backend services depend on entity names).

**Suggested execution:**
1. Task 1 → Task 2 (sequential, backend)
2. Task 3 + Task 4 (parallel, frontends)

Or use subagent-driven-development:
- Subagent 1: Backend (Task 1 + Task 2 sequentially)
- Subagent 2: Admin Frontend (Task 3)
- Subagent 3: Customer Frontend (Task 4)
