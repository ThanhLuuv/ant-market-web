# E-Antoree - Nền tảng học trực tuyến

E-Antoree là một nền tảng học trực tuyến hiện đại, kết nối học viên với giáo viên chuyên nghiệp thông qua các buổi học 1-1 và khóa học có cấu trúc.

## 🚀 Tính năng chính

### 👨‍🎓 Học viên (Student)
- Đăng ký/đăng nhập với email hoặc Google
- Tìm kiếm và lọc giáo viên theo môn học, trình độ, giá cả
- Xem hồ sơ chi tiết của giáo viên (bio, kỹ năng, chứng chỉ, khóa học)
- Duyệt và đăng ký khóa học
- Đặt buổi học (trial hoặc buổi chính)
- Thanh toán qua VietQR/PayOS/VNPay
- Quản lý lịch học và lịch sử thanh toán

### 👨‍🏫 Giáo viên (Teacher)
- Tạo và quản lý hồ sơ cá nhân
- Khai báo kỹ năng và môn học có thể dạy
- Tạo và quản lý khóa học (tối đa 3 khóa tiêu biểu)
- Upload và quản lý chứng chỉ
- Quản lý yêu cầu buổi học từ học viên
- Theo dõi thu nhập và lịch dạy

### 👨‍💼 Quản trị viên (Admin)
- Duyệt hồ sơ giáo viên mới
- Duyệt chứng chỉ giáo viên
- Duyệt và xuất bản khóa học
- Quản lý thanh toán và buổi học
- Theo dõi hoạt động hệ thống

## 🛠 Công nghệ sử dụng

- **Frontend**: React 18 + TypeScript + Vite
- **UI Library**: Tailwind CSS + Headless UI
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Icons**: Heroicons
- **Styling**: Tailwind CSS với custom design system

## 📁 Cấu trúc dự án

Dự án được tổ chức theo kiến trúc **Domain-Driven Design (DDD)** với cấu trúc feature-based:

```
src/
├── shared/                    # Shared utilities và components
│   ├── api/                  # API layer và data fetching
│   ├── components/           # Reusable UI components
│   ├── constants/            # Constants và configuration
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript type definitions
│   └── utils/                # Utility functions
├── features/                 # Feature modules
│   ├── auth/                 # Authentication feature
│   ├── student/              # Student features
│   ├── teacher/              # Teacher features
│   ├── admin/                # Admin features
│   └── home/                 # Home page
└── App.tsx                   # Main application component
```

## 🚀 Cài đặt và chạy dự án

### Yêu cầu hệ thống
- Node.js 18+ 
- npm hoặc yarn

### Cài đặt

1. **Clone repository**
```bash
git clone <repository-url>
cd e-antoree
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Cấu hình environment variables**
```bash
# Tạo file .env
VITE_API_BASE_URL=http://localhost:3000/api
```

4. **Chạy development server**
```bash
npm run dev
```

5. **Mở trình duyệt**
Truy cập `http://localhost:5173` để xem ứng dụng

## 📋 Scripts có sẵn

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run preview` - Preview production build
- `npm run lint` - Chạy ESLint

## 🎨 Design System

Dự án sử dụng Tailwind CSS với custom design system:

### Colors
- **Primary**: Blue palette (600, 700, 800)
- **Secondary**: Gray palette (100, 200, 300, 400, 500, 600, 700, 800, 900)

### Components
- **Button**: Primary, Secondary, Outline, Ghost, Danger variants
- **Input**: Với label, error states, icons
- **Card**: Header, Content, Footer sections
- **Modal**: Responsive modal với backdrop

## 🔧 API Integration

Dự án được thiết kế để tích hợp với REST API backend:

### Endpoints chính
- `/api/auth/*` - Authentication
- `/api/teachers/*` - Teacher management
- `/api/offerings/*` - Course management
- `/api/sessions/*` - Session management
- `/api/payments/*` - Payment processing
- `/api/subjects/*` - Subject management

### Data Models
Tất cả data models được định nghĩa trong `src/shared/types/index.ts` theo đúng database schema.

## 🚧 Tính năng đang phát triển

- [ ] Hoàn thiện các trang teacher features
- [ ] Hoàn thiện các trang admin features
- [ ] Tích hợp payment gateway thực tế
- [ ] Real-time notifications
- [ ] Video call integration
- [ ] File upload system
- [ ] Email notifications
- [ ] Mobile responsive optimization

## 📝 Database Schema

Dự án được thiết kế để hoạt động với MySQL database với schema được định nghĩa trong documentation. Các bảng chính:

- `users` - Thông tin người dùng
- `teachers` - Thông tin giáo viên
- `subjects` - Môn học
- `teacher_subjects` - Kỹ năng giáo viên
- `certificates` - Chứng chỉ
- `offerings` - Khóa học
- `sessions` - Buổi học
- `payments` - Thanh toán
- `reviews` - Đánh giá

## 🤝 Đóng góp

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

Dự án này được phân phối dưới MIT License. Xem `LICENSE` để biết thêm thông tin.

## 📞 Liên hệ

- Email: contact@antoree.com
- Website: https://antoree.com

---

**Lưu ý**: Đây là phiên bản frontend của dự án E-Antoree. Backend API cần được phát triển riêng để ứng dụng hoạt động đầy đủ.