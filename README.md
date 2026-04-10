# Mini Shop API - NestJS Backend

Backend API cho bài mini project gồm:

- Đăng nhập bằng `session`
- Lưu `theme` bằng `cookie`
- Trang cá nhân `/profile` có bộ đếm số lần truy cập trong cùng phiên
- Xem danh sách sản phẩm
- Thêm, sửa, xóa sản phẩm trong giỏ hàng
- Khu vực quản trị để CRUD sản phẩm

## 1. Cấu trúc thư mục

```text
src/
  app.controller.ts
  app.module.ts
  main.ts
  shared/
    constants/
    guards/
    interfaces/
    types/
    utils/
  modules/
    admin/
    auth/
    cart/
    products/
    profile/
    theme/
```

## 2. Cài đặt và chạy

```bash
npm install
npm run start:dev
```

Do PowerShell trên máy Windows có thể chặn `npm.ps1`, nếu gặp lỗi execution policy hãy dùng:

```bash
npm.cmd install
npm.cmd run start:dev
```

Server mặc định chạy tại:

```text
http://localhost:3000
```

## 3. Quy ước nghiệp vụ

- Theme chỉ chấp nhận `light` hoặc `dark`
- Cookie `theme` sống trong 10 phút
- Nếu chưa đăng nhập mà vào `/profile` sẽ bị chuyển hướng về `/login`
- Đăng nhập bằng username `admin` sẽ có quyền quản trị
- Giỏ hàng được lưu trong `session`, nên mỗi phiên đăng nhập có giỏ hàng riêng
- Dữ liệu sản phẩm hiện được lưu trong bộ nhớ để phục vụ bài mini project

## 4. Danh sách API

### Trang chủ và theme

- `GET /`
- `GET /set-theme/light`
- `GET /set-theme/dark`

### Xác thực và profile

- `GET /login`
- `POST /login`
- `GET /profile`
- `GET /logout`
- `POST /logout`

### Sản phẩm

- `GET /products`
- `GET /products/:id`

### Giỏ hàng

- `GET /cart`
- `POST /cart/items`
- `PATCH /cart/items/:productId`
- `DELETE /cart/items/:productId`
- `DELETE /cart/clear`

### Quản trị

- `GET /admin`
- `GET /admin/products`
- `GET /admin/products/:id`
- `POST /admin/products`
- `PATCH /admin/products/:id`
- `DELETE /admin/products/:id`

## 5. Hướng dẫn test bằng Postman

### Bước 1: Kiểm tra route gốc

Request:

- `GET http://localhost:3000/`

Kỳ vọng:

- Trả về `title: "Mini Profile App"`
- Nếu chưa đăng nhập: `message: "Bạn chưa đăng nhập"`
- `theme` mặc định là `light`

### Bước 2: Test cookie theme

Request:

- `GET http://localhost:3000/set-theme/dark`

Kỳ vọng:

- Response thành công
- Postman lưu cookie `theme=dark`

Sau đó gọi lại:

- `GET http://localhost:3000/`

Kỳ vọng:

- `theme` trả về là `dark`

Test lỗi:

- `GET http://localhost:3000/set-theme/blue`

Kỳ vọng:

- HTTP `400 Bad Request`

### Bước 3: Test đăng nhập session

Request:

- `POST http://localhost:3000/login`

Body JSON:

```json
{
  "username": "nam"
}
```

Kỳ vọng:

- Trả về `message: "Đăng nhập thành công."`
- Có cookie session `mini_shop_sid`
- Có `loginTime`

### Bước 4: Test trang cá nhân

Request:

- `GET http://localhost:3000/profile`

Kỳ vọng lần đầu:

- Có `username`
- Có `loginTime`
- `profileVisitCount = 1`

Gọi lại thêm vài lần:

- `GET http://localhost:3000/profile`

Kỳ vọng:

- `profileVisitCount` tăng dần `2`, `3`, `4`...

### Bước 5: Test logout

Request:

- `GET http://localhost:3000/logout`

hoặc

- `POST http://localhost:3000/logout`

Kỳ vọng:

- Session bị xóa

Sau đó gọi:

- `GET http://localhost:3000/profile`

Kỳ vọng:

- Bị redirect về `/login`

### Bước 6: Test xem sản phẩm

Request:

- `GET http://localhost:3000/products`

Kỳ vọng:

- Chỉ thấy các sản phẩm `isPublished = true`

Request:

- `GET http://localhost:3000/products/1`

Kỳ vọng:

- Xem chi tiết sản phẩm công khai

### Bước 7: Test giỏ hàng

Yêu cầu:

- Phải đăng nhập trước

Thêm vào giỏ:

- `POST http://localhost:3000/cart/items`

Body JSON:

```json
{
  "productId": 1,
  "quantity": 2
}
```

Xem giỏ:

- `GET http://localhost:3000/cart`

Cập nhật số lượng:

- `PATCH http://localhost:3000/cart/items/1`

Body JSON:

```json
{
  "quantity": 4
}
```

Xóa 1 sản phẩm:

- `DELETE http://localhost:3000/cart/items/1`

Xóa toàn bộ giỏ:

- `DELETE http://localhost:3000/cart/clear`

### Bước 8: Test khu vực quản trị

Đăng nhập bằng tài khoản quản trị:

- `POST http://localhost:3000/login`

Body JSON:

```json
{
  "username": "admin"
}
```

Xem dashboard:

- `GET http://localhost:3000/admin`

Lấy toàn bộ sản phẩm:

- `GET http://localhost:3000/admin/products`

Tạo sản phẩm:

- `POST http://localhost:3000/admin/products`

Body JSON:

```json
{
  "name": "Loa mini bluetooth",
  "description": "Loa nghe nhạc nhỏ gọn, phù hợp du lịch.",
  "price": 650000,
  "stock": 12,
  "category": "audio",
  "isPublished": true
}
```

Cập nhật sản phẩm:

- `PATCH http://localhost:3000/admin/products/1`

Body JSON:

```json
{
  "price": 990000,
  "stock": 20
}
```

Xóa sản phẩm:

- `DELETE http://localhost:3000/admin/products/2`

## 6. Gợi ý tạo Postman Collection

Trong Postman, nên tạo 2 folder:

- `User API`
- `Admin API`

Và bật lưu cookie để Postman tự giữ:

- `theme`
- `mini_shop_sid`

Nếu muốn test tách biệt user thường và admin, hãy dùng 2 Postman Collection hoặc 2 session khác nhau.
