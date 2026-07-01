# Workshop: Thêm Address, hiển thị giờ và số ghế trống

## Mục tiêu

Bổ sung các field còn thiếu cho Workshop trên cả backend và frontend:
- **Address**: địa điểm tổ chức workshop (admin tự nhập)
- **Giờ**: hiển thị giờ từ `schedule` ngoài ngày đã có
- **Số ghế trống**: hiển thị rõ ràng trên card và detail

## Thay đổi

### Backend

**Workshop entity** (`entity/Workshop.java`)
- Thêm field: `@NotBlank private String address`

**WorkshopDTO** (`payloads/WorkshopDTO.java`)
- Thêm field: `private String address`

**WorkshopServiceImpl** (`service/impl/WorkshopServiceImpl.java`)
- Bổ sung `dto.setAddress(workshop.getAddress())` trong manual mapping của `getAllWorkshops()`

### Frontend

**WorkshopDetail.jsx** (`pages/products/WorkshopDetail.jsx`)
- Replace hardcode "TechHub Center, SF" → `workshop.address`
- Hiển thị giờ từ `workshop.schedule` (bên cạnh ngày) — dùng `toLocaleTimeString`
- Giữ nguyên progress bar ghế trống (`quantity / maxParticipants`)

**WorkshopCard** (`pages/home/WorkshopCard.jsx` + `components/WorkshopCard.jsx`)
- Thêm dòng hiển thị ngày giờ + địa chỉ + số ghế trống

### API

Không thay đổi — `PUT /admin/workshops/{id}` và `POST /admin/workshop-types/{id}/workshops` đã nhận/sẽ trả về field mới qua ModelMapper.
