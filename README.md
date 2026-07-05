# 🎉 CodeAlpha Event Registration System

A RESTful Event Registration System built with **Node.js**, **Express.js**, **MongoDB Atlas**, and **JWT Authentication** as part of the **CodeAlpha Backend Development Internship**.

The API allows organizers to securely manage events while enabling participants to register for events without creating an account.

---

## 🚀 Features

### Authentication (Organizer)

* Organizer Registration
* Organizer Login
* JWT Authentication
* Password Hashing using bcrypt
* Protected Routes

### Event Management

* Create Event
* View All Events
* View Single Event
* Update Event
* Delete Event

### Registration Management

* Register for an Event
* View All Registrations
* View Single Registration
* Cancel Registration
* Prevent Duplicate Registrations
* Event Capacity Validation

### Additional Features

* MVC Architecture
* Repository Pattern
* Service Layer
* MongoDB Atlas Integration
* Global Error Handling
* Async Error Wrapper
* Request Logging with Morgan
* Environment Variable Configuration

---

# 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (jsonwebtoken)
* bcrypt
* Morgan
* dotenv
* Postman
* Render

---

# 📂 Project Structure

```text
event-registration-system
│
├── src
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── repositories
│   ├── routes
│   ├── services
│   ├── utils
│   ├── app.js
│   └── server.js
│
├── Postman
│   └── CodeAlpha Event Registration API.postman_collection.json
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/NeoMarvin/CodeAlpha-Event-Registration-System.git
```

Navigate into the project

```bash
cd event-registration-system
```

Install dependencies

```bash
npm install
```

Create a `.env` file in the project root.

Example:

```env
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key
```

Run the development server

```bash
npm run dev
```

Production

```bash
npm start
```

---

# 🔑 Authentication

Only **Organizers** are required to authenticate.

Protected endpoints require a JWT Bearer Token.

Example Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| POST   | `/api/auth/register` | Register Organizer |
| POST   | `/api/auth/login`    | Login Organizer    |

---

## Events

| Method | Endpoint          | Description                |
| ------ | ----------------- | -------------------------- |
| POST   | `/api/events`     | Create Event *(Protected)* |
| GET    | `/api/events`     | Get All Events             |
| GET    | `/api/events/:id` | Get Single Event           |
| PATCH  | `/api/events/:id` | Update Event *(Protected)* |
| DELETE | `/api/events/:id` | Delete Event *(Protected)* |

---

## Registrations

| Method | Endpoint                 | Description                            |
| ------ | ------------------------ | -------------------------------------- |
| POST   | `/api/registrations`     | Register for Event                     |
| GET    | `/api/registrations`     | View All Registrations *(Protected)*   |
| GET    | `/api/registrations/:id` | View Single Registration *(Protected)* |
| DELETE | `/api/registrations/:id` | Cancel Registration                    |

---

# 📮 Postman Collection

All API endpoints were tested using Postman.

Import the Postman collection located in:

```text
Postman/CodeAlpha Event Registration API.postman_collection.json
```

---

# 🌍 Deployment

**Live API**

```

```

Example

```
https://event-registration-system.onrender.com
```

---

# 🧪 Testing

The API has been tested for:

* Organizer Registration
* Organizer Login
* JWT Authentication
* Protected Routes
* Event CRUD Operations
* Event Capacity Validation
* Duplicate Registration Prevention
* Registration Cancellation
* Error Handling

---

# 🔮 Future Improvements (Version 2)

* Participant Authentication
* Role-Based Authorization
* Event Search
* Pagination
* Input Validation using Joi or express-validator
* Email Notifications
* QR Code Tickets
* Forgot Password
* Email Verification
* User Dashboard
* Registration History
* Rate Limiting
* Helmet Security

---

# 👨‍💻 Author

**Pamilerin Adegbite**

Backend Developer | Software Engineering Student

GitHub: https://github.com/NeoMarvin

LinkedIn: https:linkedin.com/in/pamilerin-adegbite

---

# 📄 License

This project was developed for educational purposes as part of the **CodeAlpha Backend Development Internship**.
