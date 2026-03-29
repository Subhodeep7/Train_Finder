# 🚆 Train Management System (Full Stack Project)

## 📌 Overview

This is a basic full-stack application built using:

* **Backend:** Spring Boot (Java)
* **Frontend:** HTML, CSS, JavaScript

The application allows users to interact with train-related data through REST APIs and a simple user interface.

---

## 🏗️ Project Structure

```
TrainApp/
├── backend/ (Spring Boot - TrainApp)
├── Train_UI/ (Frontend - HTML/CSS/JS)
├── pom.xml
└── README.md
```

---

## ⚙️ Technologies Used

### Backend

* Spring Boot
* Spring Web
* Maven
* MySQL (if used)

### Frontend

* HTML
* CSS
* JavaScript (Fetch API)

---

## 🚀 How to Run the Project

### 1️⃣ Run Backend (Spring Boot)

```bash
cd TrainApp
mvn spring-boot:run
```

Backend will start at:

```
http://localhost:8080
```

---

### 2️⃣ Run Frontend

Go to:

```
Train_UI/index.html
```

👉 Open it in browser (double click or Live Server)

---

## 🔗 API Integration

Frontend communicates with backend using REST APIs.

Example:

```javascript
fetch("http://localhost:8080/api/trains")
```

---

## ⚠️ CORS Configuration (Important)

Make sure your controller allows frontend requests:

```java
@CrossOrigin(origins = "*")
@RestController
public class TrainController {
}
```

---

## ✨ Features

* Train data management (CRUD)
* REST API integration
* Simple UI interaction
* Full-stack architecture

---

## 👥 Contributors

* Backend Developer: *Your Name*
* Frontend Developer: *Friend Name*

---

## 📌 Future Improvements

* Add authentication (JWT)
* Use React for frontend
* Deploy on cloud (AWS / Render)
* Database optimization

---

## 🧠 Learning Outcome

* Understanding REST APIs
* Frontend-backend integration
* Git & GitHub collaboration
* Spring Boot fundamentals

---

## ⭐ Notes

This project is built for learning and demonstration purposes as part of a full-stack development journey.
