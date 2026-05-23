# 🛍️ ShopNow — Full-Stack E-Commerce Application

A **production-ready** e-commerce platform built with **React.js + Node.js + MongoDB Atlas (free)**. Features beautiful UI, secure auth, cart, wishlist, orders, Stripe payments, and a full admin panel.

---

## 🚀 Tech Stack

| Layer     | Technology |
|-----------|-----------|
| Frontend  | React 18 + Vite + Tailwind CSS + Zustand |
| Backend   | Node.js + Express.js |
| Database  | MongoDB Atlas (Free Tier) |
| Auth      | JWT + bcrypt |
| Payments  | Stripe (test mode — free) |
| State     | Zustand (with persistence) |

---

## ✨ Features

### 🛒 Customer
- Browse products with **search, filter, sort, pagination**
- **Product detail** page with image gallery, reviews, related items
- **Shopping cart** (persists across sessions)
- **Wishlist** support
- **Checkout** with multi-step flow + Cash on Delivery
- **My Orders** with real-time status tracking
- **User profile** — update name, phone, change password
- Secure **JWT authentication**

### ⚙️ Admin Panel
- **Dashboard** — revenue, orders, product stats
- **Product management** — add, edit, deactivate, search, paginate
- **Order management** — view all orders, update status (pending → delivered)
- Role-based access control

### 🔒 Security
- Helmet.js security headers
- Rate limiting (100 req/15 min)
- Input validation with express-validator
- Password hashing with bcrypt (12 rounds)
- JWT token expiry
- CORS protection

---

## 📁 Project Structure

```
ecommerce/
├── backend/
│   ├── models/          # Mongoose schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Category.js
│   ├── routes/          # Express routes
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── payments.js
│   │   ├── categories.js
│   │   ├── reviews.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js      # JWT middleware
│   ├── server.js        # App entry point
│   ├── seed.js          # Sample data seeder
│   ├── .env.example     # Environment variables template
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/  # Navbar, Footer, ProductCard
    │   ├── pages/       # All page components
    │   │   ├── admin/   # Admin dashboard, products, orders
    │   │   ├── Home.jsx
    │   │   ├── Products.jsx
    │   │   ├── ProductDetail.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx
    │   │   ├── Orders.jsx
    │   │   ├── Profile.jsx
    │   │   └── Wishlist.jsx
    │   ├── store.js     # Zustand stores (auth, cart, wishlist)
    │   ├── api.js       # Axios instance with interceptors
    │   └── App.jsx      # Routes configuration
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## ⚡ Quick Start

### 1. Prerequisites
- Node.js v18+
- npm v9+
- MongoDB Atlas account (free) → https://www.mongodb.com/cloud/atlas

### 2. Clone / Extract the project
```bash
cd ecommerce
```

### 3. Configure Backend Environment
```bash
cd backend
cp .env.example .env
```

Edit `.env` and fill in:
```
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/ecommerce
JWT_SECRET=any-long-random-string-here
STRIPE_SECRET_KEY=sk_test_your_key   # from stripe.com
CLIENT_URL=http://localhost:3000
```

### 4. Install Dependencies
```bash
# From project root
cd ..
npm install        # installs concurrently

cd backend
npm install

cd ../frontend
npm install
```

### 5. Seed Sample Data (optional but recommended)
```bash
cd backend
node seed.js
```
This creates:
- ✅ Admin account: `admin@shopnow.com` / `admin123`
- ✅ 6 categories
- ✅ 12 sample products

### 6. Start Development Servers
```bash
# Terminal 1 — Backend (port 5000)
cd backend
npm run dev

# Terminal 2 — Frontend (port 3000)
cd frontend
npm run dev
```

Or from root with concurrently:
```bash
npm run dev
```

### 7. Open in Browser
- **Store**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin (login with admin credentials)

---

## 🔑 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register user | — |
| POST | /api/auth/login | Login | — |
| GET | /api/auth/me | Get profile | ✅ |
| PUT | /api/auth/profile | Update profile | ✅ |
| PUT | /api/auth/password | Change password | ✅ |
| GET | /api/products | List products (search/filter/sort) | — |
| GET | /api/products/:id | Product detail | — |
| POST | /api/products | Create product | Admin |
| PUT | /api/products/:id | Update product | Admin |
| DELETE | /api/products/:id | Deactivate product | Admin |
| GET | /api/categories | List categories | — |
| POST | /api/categories | Create category | Admin |
| POST | /api/orders | Create order | ✅ |
| GET | /api/orders/my | My orders | ✅ |
| GET | /api/orders/:id | Order detail | ✅ |
| GET | /api/orders | All orders | Admin |
| PATCH | /api/orders/:id/status | Update status | Admin |
| POST | /api/reviews/:productId | Add review | ✅ |
| POST | /api/payments/create-intent | Stripe payment intent | ✅ |

---

## 🌐 Deployment (Free Options)

### Backend → Render.com (free)
1. Push backend folder to GitHub
2. Create Web Service on render.com
3. Set environment variables
4. Deploy!

### Frontend → Vercel (free)
1. Push frontend folder to GitHub
2. Import to vercel.com
3. Set `VITE_API_URL` env var pointing to Render backend
4. Deploy!

### Database → MongoDB Atlas (free 512MB)
- Already configured if you followed setup above

---

## 📦 Building for Production

```bash
# Build frontend
cd frontend
npm run build

# The /dist folder can be served statically
# Or configure Express to serve it:
# app.use(express.static('frontend/dist'))
```

---

## 🔧 Customization

- **Store name**: Search & replace "ShopNow" across files
- **Currency**: Change `₹` to your currency in ProductCard, Cart, Checkout
- **Colors**: Edit `tailwind.config.js` → `colors.primary`
- **Shipping logic**: Edit `orders.js` route (currently free over ₹500)
- **Tax rate**: Currently 18% GST in `orders.js` and `Cart.jsx`
- **Admin email**: Change in seed.js before seeding

---

## 📞 Support

For questions or issues, check:
- MongoDB Atlas docs: https://www.mongodb.com/docs/atlas
- Stripe test docs: https://stripe.com/docs/testing
- Vite docs: https://vitejs.dev/guide
- Express docs: https://expressjs.com
