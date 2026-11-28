# 🏔️ BEYOND 9 TO 5 – Trekking & Adventure Booking Platform

> **"Escape the Routine. Explore the Extraordinary."**  
> Official Instagram: [@beyond9to5__](https://www.instagram.com/beyond9to5__/)  
> Reference Design: Inspired by Trekkers of India and built for working professionals.

---

## 🌟 Overview

**BEYOND 9 TO 5** is a complete, full-stack **MERN** (MongoDB, Express.js, React, Node.js) trekking and adventure booking platform. It caters specifically to working professionals seeking to break free from high-stress work and embark on certified Himalayan summit treks and weekend getaways.

---

## 🚀 Live Services

- **Frontend (React + Tailwind + Vite):** [http://localhost:5173](http://localhost:5173)
- **Backend API (Node.js + Express):** [http://localhost:5000](http://localhost:5000)
- **Health Check API:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🔑 Demo & Admin Credentials

| Role | Email | Password | Access Privileges |
|---|---|---|---|
| **Administrator** | `admin@beyond9to5.com` | `AdminPassword123!` | Full Admin Dashboard, Trek Management, Bookings & Slot Control, Content & Gallery Editor |
| **Demo Adventurer** | `rohan@example.com` | `UserPassword123!` | User Dashboard, Book Treks, Payment Checkout, Boarding Tickets |

*(Note: The login page includes 1-click quick-fill buttons for both accounts for instant evaluation).*

---

## 🛠️ Technology Stack

### Frontend:
- **React.js 18** (Vite build system)
- **Tailwind CSS** (Custom adventure color palette: Forest Green, Sand/Off-White, Charcoal, Adventure Amber)
- **React Router DOM v6** (Protected user and admin routes)
- **Lucide React** (Modern clean outdoor icons)
- **Canvas Confetti** (Booking celebration effects)
- **Axios** (With automatic JWT authorization interceptor)

### Backend:
- **Node.js** & **Express.js** REST API
- **MongoDB** & **Mongoose** Object Modeling (with automatic in-memory zero-config dev server)
- **JWT (JSON Web Tokens)** & **bcryptjs** password hashing
- **Razorpay Payment Gateway** integration (Order creation & signature verification)
- **Multer** for local & cloud image poster uploads

---

## 📦 Project Directory Structure

```
beyond9to5/
├── backend/
│   ├── config/
│   │   └── db.js                 # Mongo connection with auto-memory dev fallback
│   ├── controllers/
│   │   ├── authController.js     # User registration, login, and profiles
│   │   ├── trekController.js     # Multi-criteria search, slug lookup, and admin CRUD
│   │   ├── bookingController.js  # Real-time slot reservation and Razorpay checkout
│   │   ├── paymentController.js  # Transaction logs and signatures
│   │   ├── contentController.js  # Instagram gallery, reviews, and lead inquiries
│   │   └── adminController.js    # Business KPI statistics and revenue summaries
│   ├── models/
│   │   ├── User.js               # User & admin schemas with bcrypt hashing
│   │   ├── Trek.js               # Treks with itineraries, batches, and live slots
│   │   ├── Booking.js            # Customer bookings with participant roster
│   │   ├── Payment.js            # Razorpay orders and verification logs
│   │   ├── Testimonial.js        # Professional corporate reviews
│   │   ├── Gallery.js            # Instagram community feed posts
│   │   └── ContactMessage.js     # Customer trail inquiries
│   ├── routes/                   # Clean REST route definitions
│   ├── middleware/               # JWT authentication and error handlers
│   ├── utils/
│   │   └── seedData.js           # Authentic Himalayan treks, 2026/27 batches, reviews
│   ├── server.js                 # Main Express server entrypoint
│   ├── .env                      # Active environment configuration
│   └── .env.example              # Environment variables template
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/           # Navbar, Footer, TrekCard, Badges
    │   │   ├── home/             # HeroSection, FeaturedTreks, WhyChooseUs, InstagramFeed
    │   │   └── trek/             # ItineraryTimeline, InclusionsExclusions, ThingsToCarry, BookingWidget
    │   ├── context/              # AuthContext and BookingContext
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── ExploreTreksPage.jsx
    │   │   ├── TrekDetailsPage.jsx
    │   │   ├── BookingPage.jsx
    │   │   ├── BookingConfirmationPage.jsx
    │   │   ├── AboutPage.jsx
    │   │   ├── GalleryPage.jsx
    │   │   ├── ContactPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── UserDashboardPage.jsx
    │   │   └── admin/            # AdminDashboard, AdminTreks, AdminTrekEditor, AdminBookings, AdminContent
    │   ├── services/             # Axios client
    │   ├── App.jsx               # Route definitions
    │   └── main.jsx
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🏃 Running the Application

### 1. Backend Server:
```bash
cd backend
npm install
npm run dev # or: node server.js
```
The server runs at `http://localhost:5000`.

### 2. Frontend Application:
```bash
cd frontend
npm install
npm run dev
```
The frontend runs at `http://localhost:5173`.

---

## 🌲 Authentic Himalayan Treks Included

1. **Kedarkantha Winter Snow Trek** (5D/4N, 12,500 ft, Sankri Basecamp)
2. **Hampta Pass & Chandratal Lake Expedition** (5D/4N, 14,065 ft, Kullu to Spiti Valley)
3. **Kasol, Kheerganga & Tosh Weekend Escape** (3D/2N, 9,700 ft, Parvati Valley)
4. **Har Ki Dun – The Valley of Gods** (7D/6N, 11,700 ft, Govind National Park)
5. **Brahmatal Winter Summit & Alpine Lakes** (6D/5N, 12,250 ft, Trishul Massif)
6. **Triund & Snowline Weekend Trek** (2D/1N, 9,350 ft, Dhauladhar Granite Ridge)

All treks feature full day-by-day itineraries, interactive packing checklists, and 2026/2027 batch dates.
