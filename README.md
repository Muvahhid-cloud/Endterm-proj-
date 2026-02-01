                  ☕ Coffee Shop – Full Stack NoSQL Web Application
     
Github link: 
Members: Zainiddin Tursunaliev, Adilbek Zhetpspaev Group: SE-2406

Course: Advanced Databases (NoSQL)
Project Type: Web Application (Backend + Frontend)
Database: MongoDB (NoSQL)
Technology Stack: Node.js, Express, MongoDB, Mongoose, HTML, CSS, JavaScript
Authentication: JWT (JSON Web Tokens)

________________________________________

Project Overview
This project is a full-stack web application called Coffee Shop, developed as a endterm assignment for the Advanced Databases (NoSQL) course.
The application allows users to register, log in, browse coffee products, add items to a cart, place orders, and manage their own orders.
The main goal of the project is to demonstrate practical usage of MongoDB, RESTful APIs, authentication, and aggregation pipelines in a real-world scenario.

Each user has isolated data (users only see their own orders), and all data is stored and managed using MongoDB.
________________________________________


 System Architecture
Browser (Frontend)
   ↓ HTTP (fetch)
Express REST API (Backend)
   ↓
MongoDB Atlas (Database)
Architecture Layers
•	Frontend: HTML + CSS + JavaScript (served by backend)
•	Backend: Express REST API
•	Database: MongoDB with Mongoose ODM
•	Security: JWT-based authentication & authorization
________________________________________







🗂 Project Structure (Simplified)
backend/
├── public/
│   ├── pages/           # HTML pages (Menu, Cart, Orders, Login, Register)
│   ├── js/                  # Frontend logic (menu, cart, orders, auth)
│   └── css/                # Styling
│
├── src/
│   ├── models/          # MongoDB schemas
│   ├── routes/            # REST API endpoints
│   ├── controllers/     # Business logic
│   ├── middleware/   # Auth & role protection
│   └── server.js          # Server entry point
│
├── app.js
├── .env
└── README.md
________________________________________

 Database Design (MongoDB)
Collections Used
•	users
•	products
•	orders

________________________________________

Authentication & Authorization
Implemented Features
•	User Registration
•	User Login
•	JWT token generation
•	Token stored in localStorage
•	Protected routes
•	Logout (clears token)
Security Rules
•	Only authenticated users can:
o	Place orders
o	View their orders
•	Each user sees only their own orders

________________________________________





REST API Endpoints

Authentication
Method	Endpoint	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login user
Products
Method	Endpoint	Description
GET	/api/products	Get all coffee products
POST	/api/products	Create product (admin-ready)
PUT	/api/products/:id	Update product
DELETE	/api/products/:id	Delete product
Orders
Method	Endpoint	Description
POST	/api/orders	Create order
GET	/api/orders/my	Get logged-in user's orders
DELETE	/api/orders/:id	Delete an order

 




Full CRUD
 Advanced delete
 Real MongoDB persistence

 


________________________________________










 Frontend Pages
Implemented Pages
•	Home
•	Menu (12+ coffee items)
•	Cart
•	Orders
•	Login
•	Register
User Flow
1.	User registers
2.	User logs in
3.	User browses menu
4.	User adds items to cart
5.	User places order
6.	Order saved to MongoDB
7.	User views order history
8.	User can delete orders
9.	User logs out
________________________________________

 Advanced MongoDB Usage
 Embedded documents (orders.items)
 Referenced documents (userId)
 Advanced delete (findByIdAndDelete)
 Indexed fields (email uniqueness)
 Aggregation-ready architecture

________________________________________

 Environment Configuration
.env file:
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=supersecretkey
 Secure environment variables
 No secrets hardcoded 

 

________________________________________



Course Requirements Coverage
    MongoDB 
•	 CRUD operations
•	 Embedded & referenced models
•	 Advanced delete
•	 Aggregation-ready
•	 Indexes
  Backend & API 
•	 RESTful API
•	 Business logic
•	 JWT security
•	 Clean structure
  Frontend 
•	 Required pages
•	 Real backend integration
•	 Functional UI
  Documentation
•	 Database schema
•	 API documentation
•	 Architecture explanation
________________________________________
  Future Enhancements
•	Admin dashboard
•	Order status updates
•	Reviews & ratings
•	Analytics dashboard (aggregation)
________________________________________
   Final Notes
This project demonstrates a complete NoSQL-based full-stack application, fulfilling all course requirements and showcasing:
•	MongoDB expertise
•	Backend logic
•	Secure authentication
•	Real frontend-backend interaction
