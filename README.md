# 🌸 Aurora Beauty AI

**AI-Powered Beauty & Skincare E-Commerce Platform**

Aurora Beauty AI is a full-stack **MERN e-commerce application** for skincare products, enhanced with a **Google Gemini-powered AI shopping assistant**.

The AI assistant understands natural-language shopping requests, recommends products from the application's catalog, and can perform actions such as managing the cart, wishlist, checkout navigation, and order tracking.

---

## ✨ Features

### 🛍️ E-Commerce

- User registration and JWT authentication
- Product browsing, search, filtering, and details
- Product ratings and reviews
- Shopping cart with quantity management
- Wishlist management
- Checkout with Razorpay test payments
- Order placement and order history
- Order tracking and return/refund flow
- Product recommendations
- Responsive UI
- Admin dashboard for products, users, orders, and analytics

### 🤖 AI Shopping Assistant

- Gemini-powered conversational assistant
- Product recommendations from the application catalog
- Natural-language product search
- Budget-based recommendations
- Product comparison
- Skincare routine suggestions
- Cart and wishlist actions
- Checkout assistance
- Order tracking assistance
- Typo-tolerant queries
- Multi-turn conversation support

### 🐳 Docker

- Separate frontend and backend containers
- Docker Compose orchestration
- React production build served with Nginx
- Node.js + Express backend container
- Environment variables kept outside Docker images
- Docker Hub images for frontend and backend

---

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| **Frontend** | React, React Router, Redux Toolkit, Axios, Framer Motion |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose |
| **Authentication** | JWT, bcryptjs |
| **AI** | Google Gemini, Google GenAI SDK |
| **Payments** | Razorpay |
| **Media** | Cloudinary, Multer |
| **Email** | Nodemailer |
| **DevOps** | Docker, Docker Compose, Nginx |

---

## 🏗️ Architecture

```text
                    ┌──────────────────┐
                    │       User       │
                    └────────┬─────────┘
                             │
                             ▼
                 ┌────────────────────────┐
                 │    React + Nginx       │
                 │       Frontend         │
                 │       Port 3000        │
                 └───────────┬────────────┘
                             │ REST API
                             ▼
                 ┌────────────────────────┐
                 │   Node.js + Express    │
                 │       Backend          │
                 │       Port 5000        │
                 └───────┬────────┬───────┘
                         │        │
                ┌────────┘        └────────┐
                ▼                          ▼
        ┌──────────────┐           ┌──────────────┐
        │ MongoDB Atlas│           │  Gemini API  │
        │   Database   │           │ AI Assistant │
        └──────────────┘           └──────────────┘
```

### 🐳 Docker Architecture

```text
Docker Compose
      │
      ├── aurora-frontend
      │      React + Nginx
      │      Port 3000
      │
      └── aurora-backend
             Node.js + Express
             Port 5000
```

---

## 📁 Project Structure

```text
aurora-beauty-ai/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── context/
│   │   └── styles/
│   ├── Dockerfile
│   └── nginx.conf
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── Dockerfile
│
├── docker-compose.yml
├── Aurora_Beauty_AI_API_Collection.json
├── package.json
├── .gitignore
└── LICENSE
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas
- Google Gemini API key
- Razorpay test account
- Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/khushhiityagi-cmyk/aurora-beauty-ai.git
cd aurora-beauty-ai
```

### 2. Install dependencies

```bash
npm run install-all
```

### 3. Configure environment variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
EMAIL=your_email
EMAIL_PASSWORD=your_email_app_password
FRONTEND_URL=http://localhost:3000
```

Create `frontend/.env`:

```env
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```


### 4. Run in development

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

Backend:

```text
http://localhost:5000
```

---

## 🐳 Run with Docker

Make sure **Docker Desktop** is running.

### Build and start the application

```bash
docker compose up --build
```

Open the application:

```text
http://localhost:3000
```

### Run in detached mode

```bash
docker compose up -d
```

### Check running containers

```bash
docker ps
```

### View logs

```bash
docker compose logs
```

### Stop the containers

```bash
docker compose down
```

---

## 🐳 Docker Hub

The project is containerized into two services:

```text
Frontend → React + Nginx
Backend  → Node.js + Express
```

Docker images:

- `khushhiityagi/aurora-beauty-ai-frontend`
- `khushhiityagi/aurora-beauty-ai-backend`

---

## 📌 API Collection

A ready-to-import API collection is included:

```text
Aurora_Beauty_AI_API_Collection.json
```

Import it into **Postman** or another compatible API client to test the backend endpoints.

---

## 🔐 Security

- Environment variables are excluded from Git
- API keys and database credentials are not stored in source code
- JWT-based authentication
- Password hashing with bcryptjs
- Protected user and admin routes
- Razorpay payment verification
- Backend secrets remain server-side

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👩‍💻 Author

**Khushi Tyagi**

Built with ❤️ using **MERN, Gemini AI, and Docker**.