# Huong Dan Test API Bang Postman

File nay huong dan test toan bo backend Mini Shop bang Postman theo dung thu tu nghiep vu.

## 1. Chuan bi

Chay server:

```bash
npm.cmd run start:dev
```

Mac dinh API chay tai:

```text
http://localhost:3000
```

## 2. Tao Postman Environment

Tao mot environment moi trong Postman:

- `base_url` = `http://localhost:3000`

Neu muon test user thuong va admin tach biet, ban nen mo 2 Postman session hoac 2 cookie jar khac nhau.

## 3. Cau hinh de giu cookie

Backend nay dung:

- cookie `theme`
- session cookie `mini_shop_sid`

Postman can bat cookie persistence mac dinh. Chi can gui request trong cung mot session Postman la du.

## 4. Thu tu test de xuat

Nen test theo thu tu:

1. Trang chu
2. Theme cookie
3. Login session
4. Profile counter
5. Products
6. Cart
7. Logout
8. Admin

## 5. Danh sach request nen tao trong Postman

### 5.1 Home - Chua dang nhap

- Method: `GET`
- URL: `{{base_url}}/`

Ky vong:

- `title = "Mini Profile App"`
- `message = "Ban chua dang nhap"`
- `theme = "light"` neu chua set cookie

### 5.2 Set Theme Light

- Method: `GET`
- URL: `{{base_url}}/set-theme/light`

Ky vong:

- HTTP `200`
- response co `theme = "light"`
- Postman luu cookie `theme=light`

### 5.3 Set Theme Dark

- Method: `GET`
- URL: `{{base_url}}/set-theme/dark`

Ky vong:

- HTTP `200`
- response co `theme = "dark"`
- cookie `theme` duoc cap nhat

### 5.4 Set Theme Sai

- Method: `GET`
- URL: `{{base_url}}/set-theme/blue`

Ky vong:

- HTTP `400 Bad Request`

### 5.5 Home - Sau Khi Set Theme

- Method: `GET`
- URL: `{{base_url}}/`

Ky vong:

- `theme` giong voi gia tri vua set

## 6. Nhom request Auth va Profile

### 6.1 Login Info

- Method: `GET`
- URL: `{{base_url}}/login`

Ky vong khi chua dang nhap:

- `authenticated = false`
- thong diep huong dan gui `POST /login`

### 6.2 Login User Thuong

- Method: `POST`
- URL: `{{base_url}}/login`
- Header: `Content-Type: application/json`

Body:

```json
{
  "username": "nam"
}
```

Ky vong:

- HTTP `200`
- `message = "Dang nhap thanh cong."`
- response co `user.username = "nam"`
- response co `user.loginTime`
- Postman luu session cookie `mini_shop_sid`

### 6.3 Home - Sau Dang Nhap

- Method: `GET`
- URL: `{{base_url}}/`

Ky vong:

- `authenticated = true`
- `message = "Xin chao, nam"`

### 6.4 Profile - Lan 1

- Method: `GET`
- URL: `{{base_url}}/profile`

Ky vong:

- co `username`
- co `loginTime`
- `profileVisitCount = 1`

### 6.5 Profile - Lan 2

- Method: `GET`
- URL: `{{base_url}}/profile`

Ky vong:

- `profileVisitCount = 2`

Moi lan F5 hoac gui lai request nay, bo dem phai tang them 1.

## 7. Nhom request Products

### 7.1 Lay Danh Sach San Pham Public

- Method: `GET`
- URL: `{{base_url}}/products`

Ky vong:

- chi tra ve san pham co `isPublished = true`

### 7.2 Lay Chi Tiet San Pham Public

- Method: `GET`
- URL: `{{base_url}}/products/1`

Ky vong:

- lay duoc thong tin san pham id `1` neu san pham dang public

### 7.3 Lay San Pham Khong Public

- Method: `GET`
- URL: `{{base_url}}/products/3`

Ky vong:

- HTTP `404`

## 8. Nhom request Cart

Luu y:

- phai dang nhap truoc
- gio hang duoc luu trong session

### 8.1 Xem Gio Hang Rong

- Method: `GET`
- URL: `{{base_url}}/cart`

Ky vong:

- `items = []`
- `totalItems = 0`
- `totalAmount = 0`

### 8.2 Them San Pham Vao Gio

- Method: `POST`
- URL: `{{base_url}}/cart/items`
- Header: `Content-Type: application/json`

Body:

```json
{
  "productId": 1,
  "quantity": 2
}
```

Ky vong:

- HTTP `201` hoac `200` tuy Postman hien thi theo Nest route
- response co `cart.totalItems = 2`

### 8.3 Xem Gio Hang Sau Khi Them

- Method: `GET`
- URL: `{{base_url}}/cart`

Ky vong:

- co item voi `productId = 1`
- `quantity = 2`

### 8.4 Cap Nhat So Luong

- Method: `PATCH`
- URL: `{{base_url}}/cart/items/1`
- Header: `Content-Type: application/json`

Body:

```json
{
  "quantity": 4
}
```

Ky vong:

- quantity doi thanh `4`
- `cart.totalItems = 4`

### 8.5 Xoa Mot San Pham Khoi Gio

- Method: `DELETE`
- URL: `{{base_url}}/cart/items/1`

Ky vong:

- gio hang khong con item do

### 8.6 Xoa Toan Bo Gio Hang

- Method: `DELETE`
- URL: `{{base_url}}/cart/clear`

Ky vong:

- `items = []`
- `totalItems = 0`
- `totalAmount = 0`

### 8.7 Test Loi Cart Chua Dang Nhap

Sau khi logout, goi:

- Method: `GET`
- URL: `{{base_url}}/cart`

Ky vong:

- HTTP `401 Unauthorized`

## 9. Nhom request Logout

### 9.1 Logout

- Method: `POST`
- URL: `{{base_url}}/logout`

Co the dung:

- `GET {{base_url}}/logout`

Ky vong:

- `message = "Dang xuat thanh cong."`

### 9.2 Truy Cap Lai Profile Sau Logout

- Method: `GET`
- URL: `{{base_url}}/profile`

Ky vong:

- Postman bi redirect sang `{{base_url}}/login`
- neu follow redirect, ban se nhan noi dung cua `/login`

## 10. Nhom request Admin

Luu y:

- username `admin` se co quyen quan tri

### 10.1 Login Admin

- Method: `POST`
- URL: `{{base_url}}/login`
- Header: `Content-Type: application/json`

Body:

```json
{
  "username": "admin"
}
```

Ky vong:

- `user.isAdmin = true`

### 10.2 Dashboard Admin

- Method: `GET`
- URL: `{{base_url}}/admin`

Ky vong:

- co `summary.totalProducts`
- co thong diep chao quan tri vien

### 10.3 Lay Toan Bo San Pham

- Method: `GET`
- URL: `{{base_url}}/admin/products`

Ky vong:

- thay ca san pham public va hidden

### 10.4 Tao San Pham Moi

- Method: `POST`
- URL: `{{base_url}}/admin/products`
- Header: `Content-Type: application/json`

Body:

```json
{
  "name": "Loa mini bluetooth",
  "description": "Loa nghe nhac nho gon, phu hop du lich.",
  "price": 650000,
  "stock": 12,
  "category": "audio",
  "isPublished": true
}
```

Ky vong:

- tao thanh cong
- response tra ve `product.id` moi

### 10.5 Cap Nhat San Pham

- Method: `PATCH`
- URL: `{{base_url}}/admin/products/1`
- Header: `Content-Type: application/json`

Body:

```json
{
  "price": 990000,
  "stock": 20
}
```

Ky vong:

- gia va ton kho duoc cap nhat

### 10.6 Xoa San Pham

- Method: `DELETE`
- URL: `{{base_url}}/admin/products/2`

Ky vong:

- response co thong diep xoa thanh cong

### 10.7 Test Loi User Thuong Vao Admin

Dang nhap bang user thuong roi goi:

- Method: `GET`
- URL: `{{base_url}}/admin`

Ky vong:

- HTTP `403 Forbidden`

## 11. Mau Test Script Nhanh Trong Postman

Co the them vao tab `Tests` cua mot so request:

```javascript
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});
```

Voi request login:

```javascript
pm.test("Login thanh cong", function () {
  const data = pm.response.json();
  pm.expect(data.user.username).to.eql("nam");
  pm.expect(data.user.loginTime).to.exist;
});
```

Voi request profile:

```javascript
pm.test("Profile counter ton tai", function () {
  const data = pm.response.json();
  pm.expect(data.profileVisitCount).to.be.a("number");
});
```

## 12. Loi Thuong Gap

### 12.1 Khong giu duoc session

Nguyen nhan thuong gap:

- Postman dang o session khac
- cookie bi xoa
- chua login ma da goi `/profile`, `/cart`, `/admin`

### 12.2 Theme khong doi

Kiem tra:

- da goi dung `GET /set-theme/light` hoac `GET /set-theme/dark`
- Postman co luu cookie `theme`

### 12.3 Admin bi 403

Kiem tra:

- dang nhap bang `username = "admin"`
- session admin chua bi ghi de boi request login user thuong

## 13. Goi y sap xep collection

Ban co the tao 3 folder trong Postman:

- `Public`
- `User`
- `Admin`

Thu tu de test nhanh:

1. `Public/Home`
2. `Public/Set Theme`
3. `User/Login`
4. `User/Profile`
5. `User/Products`
6. `User/Cart`
7. `User/Logout`
8. `Admin/Login`
9. `Admin/Dashboard`
10. `Admin/Product CRUD`
