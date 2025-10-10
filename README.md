```markdown
# 🍫 Choco Chill Project

The **Choco Chill POS (Point of Sale) System** is a full-stack web application designed to manage product sales, inventory, and user authentication for a chocolate shop.  
It is built using **React (frontend)**, **Spring Boot (backend)**, and **MySQL (database)**.

---

## 🧩 Tech Stack

### 💻 Frontend
- React.js (Vite or CRA)
- Axios (for API calls)
- React Router DOM
- Tailwind CSS (for styling)

### ⚙️ Backend
- Spring Boot
- Spring Data JPA
- Spring Security (JWT Authentication)
- MySQL Driver
- Lombok

### 🗄️ Database
- MySQL

---

## 📁 Project Structure

### 🧠 Backend (Spring Boot)
```

choco_chill_backend/
├── src/
│   ├── main/
│   │   ├── java/com/chocochill/pos/
│   │   │   ├── controller/     # REST controllers (Product, Sale, Auth)
│   │   │   ├── service/        # Business logic
│   │   │   ├── model/          # JPA entities
│   │   │   ├── repository/     # JPA repositories
│   │   │   ├── security/       # JWT config & filters
│   │   └── resources/
│   │       ├── application.properties
│   │       └── data.sql
│   └── test/
├── pom.xml

```

### 🌐 Frontend (React)
```

choco_chill_frontend/
├── src/
│   ├── components/        # UI components
│   ├── pages/             # Page views (Home, Products, Sales, Login)
│   ├── services/          # Axios API calls
│   ├── context/           # Auth context (JWT)
│   ├── App.js
│   └── main.jsx
├── package.json

````

---

## ⚡ Features

✅ User authentication with JWT (Login & Protected routes)  
✅ Manage products (Add / Update / Delete / List)  
✅ Record new sales transactions  
✅ View all sales history  
✅ Connects to MySQL database  
✅ Simple and responsive UI  

---

## 🛠️ Setup & Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Wanushka/choco_chill_project.git
cd choco_chill_project
````

---

### 2️⃣ Backend Setup (Spring Boot)

```bash
cd choco_chill_backend
```

#### Configure MySQL in `application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/choco_chill_db
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
jwt.secret=your_secret_key
```

#### Run the backend

```bash
./mvnw spring-boot:run
```

Backend will start on 👉 **[http://localhost:8080](http://localhost:8080)**

---

### 3️⃣ Frontend Setup (React)

```bash
cd choco_chill_frontend
npm install
npm run dev
```

Frontend will start on 👉 **[http://localhost:5173](http://localhost:5173)** (or similar port)

---

## 🔗 API Endpoints (Sample)

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| GET    | `/api/products`      | Get all products  |
| POST   | `/api/products`      | Add new product   |
| PUT    | `/api/products/{id}` | Update product    |
| DELETE | `/api/products/{id}` | Delete product    |
| POST   | `/api/sales`         | Create new sale   |
| POST   | `/api/auth/login`    | User login        |
| POST   | `/api/auth/register` | Register new user |

---

## 🔒 Authentication

* Uses **JWT tokens** for secure communication between frontend and backend.
* Protected routes require a valid token in the request header:

  ```
  Authorization: Bearer <token>
  ```

---

## 🧑‍💻 Developer Info

**Author:** Wanushka Lakmal
**Role:** Software Engineer / Developer
**Email:** [[wanushkalakmal@gmail.com](mailto:wanushkalakmal@gmail.com)]

---

## 🌱 Future Improvements

* Add inventory tracking and reports
* Integrate barcode scanning
* Add admin dashboard and user roles
* Generate PDF receipts

---

## 🏁 License

This project is open-source and available under the **MIT License**.

---

### 🎉 Thank You for Checking Out Choco Chill POS System!

```

```
