🌸 Aurora Beauty AI

🤖 AI-Powered Beauty & Skincare E-Commerce Platform

An intelligent MERN Stack application that combines Generative AI with a modern online shopping experience to provide personalized skincare recommendations, product discovery, and seamless shopping.

⸻

📖 Overview

Aurora Beauty AI is a full-stack AI-powered skincare e-commerce platform built using the MERN stack and Google Gemini AI.

 Aurora Beauty AI includes an intelligent shopping assistant capable of understanding natural language, recommending skincare products, building skincare routines, comparing products, managing carts and wishlists, and assisting users throughout their shopping journey.

The AI chatbot is connected directly to the product database, enabling personalized and context-aware recommendations using real product information rather than hardcoded responses.

⸻

✨ Key Features

🛍️ E-Commerce

* User Authentication (JWT)
* Product Catalog
* Product Details
* Search & Filtering
* Wishlist
* Shopping Cart
* Checkout
* Razorpay Payment Integration
* Order Tracking
* Responsive Design

⸻

🤖 AI Shopping Assistant

Aurora AI can:

* Recommend skincare products
* Suggest products based on skin type
* Recommend products within a budget
* Build complete skincare routines
* Compare two products
* Answer skincare-related questions
* Understand follow-up conversations
* Remember previous chat context
* Add products directly to cart
* Show cart
* Show wishlist
* Remove wishlist items
* Move wishlist items to cart
* Clear wishlist
* Navigate users to checkout
* Open order tracking

⸻

🧠 AI Features

Aurora AI is powered by Google Gemini and supports:

* Context-aware conversations
* Natural language understanding
* Intent detection
* Entity extraction
* Product recommendation
* Budget filtering
* Product comparison
* Shopping actions
* Catalog-aware recommendations
* Reduced hallucinations by grounding responses in the application’s product database

⸻

🚀 Tech Stack

Frontend

* React 18
* React Router DOM
* Redux Toolkit
* React Redux
* Axios
* Framer Motion
* Three.js
* React Three Fiber
* CSS3

Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* Google Gemini AI
* Razorpay
* Cloudinary
* Multer
* Nodemailer
* bcryptjs

⸻

🏗️ Project Architecture

aurora-beauty-ai
│
├── frontend
│   ├── components
│   ├── pages
│   ├── redux
│   ├── context
│   ├── styles
│   └── assets
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   └── utils
│
└── README.md

⸻

🤖 AI Chatbot Workflow

User Query
      │
      ▼
React Chat Interface
      │
      ▼
Express API
      │
      ▼
Gemini AI
(Intent + Entity Extraction)
      │
      ▼
MongoDB Product Search
      │
      ▼
Product Recommendation
      │
      ▼
Interactive Product Cards
      │
      ▼
Cart / Wishlist / Checkout

⸻


Backend

cd backend
npm install
npm run dev

Frontend

cd frontend
npm install
npm start

⸻

🔑 Environment Variables

Backend .env

PORT=5000
MONGO_URI=
JWT_SECRET=
GEMINI_API_KEY=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
EMAIL=
EMAIL_PASSWORD=
FRONTEND_URL=

⸻

📄 License

This project is licensed under the MIT License.

⸻

🌸 Thank you for visiting Aurora Beauty AI!