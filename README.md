# Soovarna Fine Jewels - Production MVC REST API Backend

A production-ready **Node.js + Express (MVC Architecture)** REST API backend with Cloudinary image storage, Stripe & Razorpay payment integrations, dynamic banner and visual engine, luxury jewelry catalog, order fulfillment tracking, bespoke inquiries, and JWT authentication.

---

## 🏛️ Project Structure
```
backend/
├── src/
│   ├── config/
│   │   ├── db.js                 # MongoDB Mongoose connection with resilient fallback
│   │   ├── cloudinary.js         # Cloudinary SDK client
│   │   └── payment.js            # Stripe & Razorpay SDK initializers
│   ├── models/                   # MVC - Models
│   │   ├── User.js               # Customer & Admin auth (bcryptjs, JWT)
│   │   ├── Product.js            # Jewelry catalog (Gold, Silver, Imitation)
│   │   ├── Order.js              # Checkout orders, payment statuses, fulfillment
│   │   ├── Banner.js             # Site visual banners, hero headlines, lookbook
│   │   ├── Media.js              # Cloudinary media assets and metadata
│   │   └── Inquiry.js            # Bespoke inquiries & salon appointments
│   ├── controllers/              # MVC - Controllers
│   │   ├── authController.js     # JWT Login, Register, Profile
│   │   ├── productController.js  # Catalog CRUD & filters
│   │   ├── bannerController.js   # Site visuals customization
│   │   ├── mediaController.js    # Cloudinary stream uploads & asset management
│   │   ├── orderController.js    # Order fulfillment pipeline
│   │   ├── paymentController.js  # Stripe sessions, Razorpay orders & verification
│   │   └── inquiryController.js  # Concierge inquiry submissions
│   ├── routes/                   # RESTful API Endpoints
│   │   ├── authRoutes.js         # /api/auth
│   │   ├── productRoutes.js      # /api/products
│   │   ├── bannerRoutes.js       # /api/banners
│   │   ├── mediaRoutes.js        # /api/media
│   │   ├── orderRoutes.js        # /api/orders
│   │   ├── paymentRoutes.js      # /api/payments
│   │   └── inquiryRoutes.js      # /api/inquiries
│   ├── middlewares/
│   │   ├── auth.js               # JWT bearer token & role validation
│   │   ├── upload.js             # Multer memory storage for Cloudinary streaming
│   │   └── errorHandler.js       # 404 handler and global exception middleware
│   ├── services/
│   │   ├── cloudinaryService.js  # Cloudinary buffer stream uploads & deletion
│   │   ├── razorpayService.js    # Razorpay order generation & HMAC verification
│   │   └── stripeService.js      # Stripe checkout session creation
│   ├── seed/
│   │   └── seedData.js           # Database seed with luxury creations & admin
│   └── app.js                    # Express app, Helmet, CORS, Morgan, Rate limiting
├── .env.example                  # Environment variables template
├── .env                          # Local environment configuration
├── package.json                  # Backend dependencies and run scripts
└── server.js                     # HTTP server entry point with health checks
```

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your keys:
```bash
cp .env.example .env
```

### 3. Seed Database
```bash
npm run seed
```

### 4. Run Development Server
```bash
npm run dev
```
Or start production server:
```bash
npm start
```
API runs on `http://localhost:5000`
Health check: `http://localhost:5000/api/health`

---

## 💳 Payment Integrations
- **Razorpay**: `POST /api/payments/razorpay/create-order` & `POST /api/payments/razorpay/verify`
- **Stripe**: `POST /api/payments/stripe/create-session`

## 📸 Cloudinary Media Storage
- `POST /api/media/upload` (Supports multipart/form-data)
- `GET /api/media`
- `DELETE /api/media/:id`
