# 🖋️ INKWELL - Full Stack Blog Application

INKWELL is a full-stack blog platform built using **Python, Django REST Framework (DRF), and JWT authentication**. It allows users to create, read, update, and delete blog posts, interact through comments and likes, and track views with a modern frontend built using HTML, CSS, and JavaScript.

---

## 🚀 Features

### 👤 Authentication
- User registration system
- JWT-based login authentication
- Secure password handling

### 📝 Blog System
- Create, read, update, delete (CRUD) blogs
- Single blog detail view
- Author-based blog management

### 💬 Interaction System
- Add comments to blogs
- Like system ❤️
- View count tracking 👀

### 🌐 Frontend
- Blog feed page
- Single blog page
- Create blog interface
- Responsive UI with HTML, CSS, JS

### ⚙️ Backend
- Django REST Framework APIs
- JWT authentication
- Pagination support
- Clean RESTful structure

---

## 🛠️ Tech Stack

- Python 🐍
- Django
- Django REST Framework (DRF)
- JWT Authentication 🔐
- SQLite
- HTML, CSS, JavaScript

---

## 📁 Project Structure
INKWELL/
│
├── backend/
│ ├── user/
│ ├── blog/
│ ├── settings.py
│
├── frontend/
│ ├── index.html
│ ├── login.html
│ ├── signup.html
│ ├── createblog.html
│ ├── singleblogview.html
│
└── README.md

---

## ⚡ API Endpoints

### User
- POST `/user/api/register/` - Register user  
- POST `/user/api/login/` - Login user (JWT)

### Blog
- GET/POST `/blogs/` - List & create blogs  
- GET `/blogs/single-view/<id>/` - Single blog  
- DELETE `/blogs/<id>/` - Delete blog  
- GET `/blogs/view-update/<id>/` - Update views  
- POST `/blogs/comment/<blog_id>/` - Add comment  

---

## 💡 What I Learned

- Building REST APIs using Django REST Framework  
- JWT Authentication system  
- Frontend + Backend integration  
- Real-world project structure  
- CRUD operations and relational models  

---

## 🚀 Future Improvements

- Search functionality  
- User profile system  
- Image optimization  
- Deployment (Render / Vercel / AWS)  
- Real-time notifications  

---

## 🙌 Acknowledgements

Built as part of my **Python with Django REST Framework learning journey** under guidance from  
**Digital Pathshala & Mentor Ishan Kafle**

---

## 📌 Author

**Soham Rajbhandari**  
[LinkedIn](https://www.linkedin.com/in/soham-rajbhandari/)

---
