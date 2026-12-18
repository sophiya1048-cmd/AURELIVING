# AURELIVING — Premium Furniture & Home Decor

**Tagline:** Make Room for Beautiful Living.

A full-stack e-commerce website built with **React.js, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB (Mongoose)**—with **zero external APIs**, **no third-party authentication**, and a **Cash on Delivery (COD)** checkout flow validated server-side.

## Folder Structure

```text
AURELIVING/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── uploads/
│   ├── config/db.js
│   ├── models/ (User, Category, Product, Cart, Wishlist, Order, Review, Address, Moodboard, Consultation, Coupon)
│   ├── middleware/ (authMiddleware.js, uploadMiddleware.js)
│   ├── controllers/ (auth, product, cart, wishlist, order, studio, admin)
│   ├── routes/ (auth, product, cart, wishlist, order, studio, admin)
│   └── utils/seed.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── public/images/
    └── src/
        ├── main.jsx
        ├── index.css
        ├── App.jsx
        ├── assets/BrandLogo.jsx
        ├── services/api.js
        ├── context/ (AuthContext, CartContext, CompareContext)
        ├── components/ (Navbar, ProtectedRoute, ProductCard)
        └── pages/ (HomePage, InspirationPage, AdminDashboard, ...)
```

## Quick Start (Local Setup)

### 1. Start MongoDB
Ensure MongoDB Community Server is running locally on `mongodb://127.0.0.1:27017`.

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
npm install
npm run seed      # Creates categories, sample products, coupon AURE10, & admin account
npm run dev       # Starts Express API on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev       # Starts Vite React app on http://localhost:5173
```

### 4. Local Images & Fonts
- Place product and interior photographs in `frontend/public/images/` matching filenames in `backend/utils/seed.js` (`hero-interior.jpg`, `cat-living.jpg`, `prod-sofa.jpg`, etc.).
- For offline typography, place `CormorantGaramond` and `Inter` `.woff2` files in `frontend/public/fonts/` and add `@font-face` rules in `frontend/src/index.css`.

### 5. Default Seeded Admin Credentials
- **Email:** `admin@aureliving.com`
- **Password:** `AdminPassword123!` (change immediately in any non-local environment)
