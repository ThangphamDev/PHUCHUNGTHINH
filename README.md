# 🍽️ PHÚC HƯNG THỊNH - Restaurant Management System

Hệ thống quản lý nhà hàng, cafe và trà toàn diện cho chuỗi PHÚC HƯNG THỊNH.

## 📋 Tổng Quan Dự Án

Website đa nền tảng phục vụ 3 roles chính:
- **👥 Khách Hàng**: Xem menu, đặt món, đặt bàn (không cần đăng ký)
- **👔 Quản Lý**: Quản lý đơn hàng, đặt bàn, thống kê
- **👨‍💼 Admin**: Quản lý toàn bộ hệ thống

## 🏗️ Kiến Trúc Hệ Thống

```
PHUCHUNGTHINH/
├── frontend/          # React + Tailwind CSS
├── backend/           # NestJS + MySQL (Coming soon)
└── docs/             # Documentation
```

## ✨ Tính Năng Chính

### 🎨 Frontend (Đã Hoàn Thành)

#### Giao Diện Khách Hàng
- ✅ **Landing Page** với GSAP animations cao cấp
- ✅ **3 Không Gian Chủ Đề:**
  - 🍽️ Nhà Hàng Cao Cấp
  - ☕ Không Gian Coffee
  - 🍵 Không Gian Tea
- ✅ **Menu/Shop Page** với filter & search
- ✅ **Shopping Cart** thông minh
- ✅ **Checkout Flow** cho đặt hàng & đặt bàn
- ✅ **Responsive Design** hoàn chỉnh

#### UX/UI Features
- ✅ Smooth scroll animations (GSAP)
- ✅ Interactive hover effects
- ✅ Mobile-friendly navigation
- ✅ Loading states & transitions
- ✅ Form validation
- ✅ Toast notifications ready

### 🔧 Backend (Đang Lên Kế Hoạch)

#### API Endpoints (Planned)
```
Authentication
- POST /auth/login
- POST /auth/register
- POST /auth/logout

Products
- GET /products
- GET /products/:id
- POST /products (Admin)
- PUT /products/:id (Admin)
- DELETE /products/:id (Admin)

Orders
- POST /orders
- GET /orders
- GET /orders/:id
- PUT /orders/:id/status (Manager)

Reservations
- POST /reservations
- GET /reservations
- PUT /reservations/:id/status (Manager)

Users (Admin)
- GET /users
- POST /users
- PUT /users/:id
- DELETE /users/:id
```

#### Database Schema (Planned)
```
Tables:
- users (id, email, password, role, ...)
- products (id, name, description, price, category, ...)
- orders (id, user_info, items, total, status, ...)
- reservations (id, user_info, date, time, people, ...)
- categories (id, name, type, ...)
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM
- **State**: React Context API
- **Animations**: GSAP + ScrollTrigger
- **Icons**: Lucide React
- **HTTP**: Fetch API (ready for Axios)

### Backend (Planned)
- **Framework**: NestJS
- **Database**: MySQL
- **ORM**: TypeORM
- **Auth**: JWT + Passport
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI

## 🎨 Design System

### Color Palette

**Primary (Coffee Theme)**
```css
--color-primary-50: #EDE0CF
--color-primary-100: #E0C0A9
--color-primary-200: #9C7055
--color-primary-300: #6A4731
--color-primary-400: #3B210A
```

**Accent (Restaurant Theme)**
```css
--color-accent-50: #CB842D
--color-accent-100: #B5190D
--color-accent-200: #922A11
```

**Secondary (Food Theme)**
```css
--color-food-50: #FFB200
--color-food-100: #FE5200
--color-food-200: #F90016
```

### Typography
- **Display**: Playfair Display (Headings)
- **Body**: Inter (Content)
- **Elegant**: Cormorant Garamond (Accents)

## 🚀 Quick Start

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Mở trình duyệt tại: http://localhost:5173

### Backend (Coming Soon)

```bash
cd backend
npm install
npm run start:dev
```

API sẽ chạy tại: http://localhost:3000

## 📦 Installation Guide

### Prerequisites
- Node.js >= 16.x
- npm hoặc yarn
- MySQL >= 8.0 (cho backend)

### Detailed Steps

1. **Clone Repository**
```bash
git clone <repository-url>
cd PHUCHUNGTHINH
```

2. **Setup Frontend**
```bash
cd frontend
npm install
npm run dev
```

3. **Setup Backend** (When ready)
```bash
cd backend
npm install
cp .env.example .env
# Configure .env với database credentials
npm run start:dev
```

## 📁 Project Structure

```
PHUCHUNGTHINH/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/      # Header, Footer
│   │   │   ├── home/        # Hero, Features
│   │   │   ├── menu/        # Product cards
│   │   │   ├── cart/        # Shopping cart
│   │   │   └── booking/     # Forms
│   │   ├── pages/           # Page components
│   │   ├── context/         # Global state
│   │   ├── hooks/           # Custom hooks
│   │   ├── utils/           # Helpers
│   │   └── assets/          # Images, fonts
│   └── package.json
│
├── backend/                 # NestJS API (Coming soon)
│   ├── src/
│   │   ├── auth/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── reservations/
│   │   └── users/
│   └── package.json
│
├── docs/                    # Documentation
│   ├── API.md              # API documentation
│   ├── DEPLOYMENT.md       # Deployment guide
│   └── CONTRIBUTING.md     # Contribution guide
│
└── README.md               # This file
```

## 🎯 Roadmap

### Phase 1: Frontend (✅ Completed)
- [x] Landing page với animations
- [x] Menu/Shop với filtering
- [x] Shopping cart
- [x] Checkout/Booking forms
- [x] Responsive design
- [x] Theme & styling

### Phase 2: Backend (🔄 In Progress)
- [ ] NestJS project setup
- [ ] Database schema design
- [ ] Authentication (JWT)
- [ ] Products API
- [ ] Orders API
- [ ] Reservations API
- [ ] Admin dashboard API

### Phase 3: Integration
- [ ] Connect frontend to backend
- [ ] Real-time updates (Socket.io)
- [ ] Payment integration
- [ ] Email notifications
- [ ] SMS notifications

### Phase 4: Admin & Manager
- [ ] Admin dashboard UI
- [ ] Manager dashboard UI
- [ ] Analytics & reports
- [ ] Inventory management

### Phase 5: Production
- [ ] Testing (Unit, E2E)
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Deployment setup
- [ ] Monitoring & logging

## 🌟 Features Highlight

### For Customers
- Browse menu across 3 categories
- Add items to cart
- Place orders for delivery
- Make table reservations
- No login required

### For Managers (Coming Soon)
- View & manage orders
- View & manage reservations
- Update order status
- Generate reports

### For Admin (Coming Soon)
- Manage products & categories
- Manage users & staff
- System configuration
- Full analytics dashboard

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](docs/CONTRIBUTING.md) for details.

## 📄 License

Copyright © 2024 PHÚC HƯNG THỊNH. All rights reserved.

## 📞 Contact

- Website: https://phuchungtinh.vn
- Email: info@phuchungtinh.vn
- Phone: 0123 456 789

## 👨‍💻 Development Team

Developed with ❤️ by the PHÚC HƯNG THỊNH Development Team

---

**Status**: 🟢 Frontend Complete | 🟡 Backend In Planning | 🔴 Not Started

Last Updated: November 2024
