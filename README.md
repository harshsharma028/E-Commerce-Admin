# E-Commerce Shop Admin Panel

A minimal **E-Commerce Admin Dashboard** built with
HTML, CSS, JavaScript, Bootstrap, Node.js, Express, and MongoDB.

This project allows a shop owner to manage products, orders, and profile details with clean UI and secure backend.

---

# 🚀 Tech Stack

### Frontend

* HTML5
* CSS3
* Bootstrap 5
* Vanilla JavaScript
* Chart.js (Dashboard chart)

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose ORM)
* JWT Authentication
* bcrypt (Password hashing)
* express-validator (Validation)
* dotenv (Configuration)

---

# 🧠 Overview

The app simulates a real admin dashboard:

* Login and protected pages
* Dashboard with stats & charts
* Product CRUD operations
* Order view and status change
* Profile updates

Backend follows **MVC structure**, has **REST APIs**, JWT middleware, validation, and global error handling.

---

# ✨ Core Features

✔ Login Authentication (JWT)
✔ Protected API Routes
✔ Dashboard Stats & Chart
✔ Product List, Pagination, Search, Sort
✔ Add & Edit Product (Modal Form)
✔ Delete Product
✔ Order List & Update Status
✔ Profile Settings
✔ Secure password storage (bcrypt)

---

# 🏗 Project Structure

```
backend/
  config/
  controllers/
  middlewares/
  models/
  routes/
  server.js

frontend/
  public/
    css/
    js/
    *.html
```

---

# 🔄 Basic Workflow

**Frontend**

1. User logs in
2. Token saved in browser
3. UI interacts with server through fetch calls
4. Dashboard loads stats & charts
5. Products & Orders shown in paginated tables

**Backend**

1. Receives requests
2. Validates data
3. Checks JWT
4. Accesses MongoDB
5. Returns JSON response

---

# ⚙️ Setup

```bash
cd backend
npm install
```

Create `.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/simple_shop_admin
JWT_SECRET=yourSecret
```

Run server:

```bash
npm run dev
```

Open frontend:

```
frontend/public/index.html
```

---

# 🔌 API Endpoints (Short)

| Method | Endpoint           | Purpose             |
| ------ | ------------------ | ------------------- |
| POST   | /auth/login        | Login user          |
| GET    | /products          | List products       |
| POST   | /products          | Add product         |
| PUT    | /products/:id      | Edit product        |
| DELETE | /products/:id      | Delete product      |
| GET    | /orders            | List orders         |
| PUT    | /orders/:id/status | Change order status |

Query support:

```
?page=1
&limit=10
&search=laptop
&sort=price_asc
```

---

# 🌱 Good Development Practices Used

* MVC architecture
* JWT protected routes
* Validation middleware
* DB config file
* Global error handler
* Environment variables
* Clean route separation

---

# 🌟 Possible Enhancements

* Product image upload
* Forgot password
* Export CSV
* Sales analytics

---

# 🔥 Git Branch Workflow (Simple)

```
main  → stable code
feature/* → new modules/UI/API work
```

Example:

```bash
git checkout -b feature/products-ui
```
