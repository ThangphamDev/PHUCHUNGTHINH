# 🍽️ PHÚC HƯNG THỊNH - Restaurant Website

Website cho chuỗi nhà hàng, cafe và trà PHÚC HƯNG THỊNH với giao diện hiện đại, chuyên nghiệp.

## ✨ Tính Năng

### 🎨 Giao Diện Khách Hàng
- **Landing Page** với GSAP animations
- **3 Không Gian Chủ Đề:**
  - 🍽️ Nhà Hàng Cao Cấp
  - ☕ Không Gian Coffee
  - 🍵 Không Gian Tea
- **Trang Menu/Shop** với filter theo danh mục
- **Giỏ Hàng** thông minh với localStorage
- **Đặt Hàng/Đặt Bàn** không cần đăng ký tài khoản
- **Responsive Design** - Tương thích mọi thiết bị

### 🎭 Animations & UX
- GSAP scroll animations
- Smooth page transitions
- Interactive hover effects
- Mobile-friendly navigation

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM
- **Animations:** GSAP + ScrollTrigger
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Playfair Display, Inter, Cormorant Garamond)

## 🎨 Color Palette

### Coffee Theme (Primary)
- `#EDE0CF` - Coffee 50
- `#E0C0A9` - Coffee 100
- `#9C7055` - Coffee 200
- `#6A4731` - Coffee 300
- `#3B210A` - Coffee 400

### Restaurant Theme
- `#CB842D` - Restaurant 50
- `#B5190D` - Restaurant 100
- `#330004` - Restaurant 200
- `#922A11` - Restaurant 300

### Food/Accent Theme
- `#FFB200` - Food 50
- `#FE5200` - Food 100
- `#F90016` - Food 200
- `#A60817` - Food 300

## 📦 Installation

### Prerequisites
- Node.js >= 16.x
- npm hoặc yarn

### Steps

1. Clone repository:
```bash
git clone <repository-url>
cd PHUCHUNGTHINH/frontend
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy development server:
```bash
npm run dev
```

4. Mở trình duyệt tại: `http://localhost:5173`

## 🚀 Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📁 Project Structure

```
frontend/
├── public/              # Static files
├── src/
│   ├── assets/         # Images, fonts
│   ├── components/     # React components
│   │   ├── layout/    # Header, Footer
│   │   ├── home/      # Hero, Features
│   │   ├── menu/      # Product cards
│   │   ├── cart/      # Shopping cart
│   │   └── booking/   # Reservation forms
│   ├── pages/         # Page components
│   │   ├── HomePage.jsx
│   │   ├── MenuPage.jsx
│   │   └── CheckoutPage.jsx
│   ├── context/       # React Context (Cart)
│   ├── hooks/         # Custom hooks
│   ├── utils/         # Utility functions
│   ├── styles/        # Additional styles
│   ├── App.jsx        # Main app component
│   ├── main.jsx       # Entry point
│   └── index.css      # Global styles + Tailwind
└── package.json
```

## 🎯 Features Detail

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent storage (localStorage)
- Real-time total calculation
- Sidebar UI with smooth animations

### Menu/Shop Page
- Category filtering (All, Restaurant, Coffee, Tea)
- Search functionality
- Grid layout responsive
- Product cards with hover effects
- Quick add to cart

### Checkout/Booking
- Dual mode: Delivery or Reservation
- No login required
- Form validation
- Order summary
- Success confirmation

## 🌐 Pages

- `/` - Home (Landing page)
- `/menu` - Menu/Shop với all products
- `/menu?category=restaurant` - Restaurant menu
- `/menu?category=coffee` - Coffee menu
- `/menu?category=tea` - Tea menu
- `/checkout` - Checkout page
- `/booking` - Reservation page

## 🎨 Customization

### Colors
Sửa trong `src/index.css` tại section `@theme`

### Fonts
Sửa Google Fonts import trong `src/index.css`

### Mock Data
Sửa mock products trong `src/pages/MenuPage.jsx`

## 🔜 Next Steps (Backend Integration)

Khi backend NestJS sẵn sàng:

1. Tạo API service layer:
```javascript
// src/services/api.js
export const fetchProducts = async () => {
  const response = await fetch('http://localhost:3000/api/products');
  return response.json();
};
```

2. Update components để sử dụng real API
3. Implement authentication nếu cần
4. Connect to database

## 📝 License

Copyright © 2024 PHÚC HƯNG THỊNH. All rights reserved.

## 👨‍💻 Developer

Developed with ❤️ by Claude Code
