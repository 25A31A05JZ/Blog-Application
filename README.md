📝 Blog Application

A Full Stack Blog Application developed as part of the Codomax Digital Solutions Internship using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

🚀 Project Overview

The Blog Application allows users to register, securely log in, create and manage blog posts, and view their published blogs through a user-friendly interface.

✨ Features

- User Registration and Login
- JWT-based Authentication
- Secure Protected Dashboard
- Create and Publish Blog Posts
- View User-Specific Blogs
- Edit and Delete Blog Posts
- User Profile Management
- Logout Functionality
- Responsive User Interface
- REST API Integration

🛠️ Technologies Used

Frontend

- HTML5
- CSS3
- JavaScript

Backend

- Node.js
- Express.js
- REST APIs
- JSON Web Token (JWT)

Database

- MongoDB
- Mongoose

📂 Project Structure

- "index.html" – Home Page
- "register.html" – User Registration
- "login.html" – User Login
- "dashboard.html" – User Dashboard
- "create-blog.html" – Create Blog Page
- "style.css" – Application Styling
- "script.js" – Frontend Functionality
- "server.js" – Backend Server
- "User.js" – User Database Model
- "Blog.js" – Blog Database Model
- "package.json" – Project Dependencies

🔌 API Endpoints

Method| Endpoint| Description
POST| "/api/register"| Register User
POST| "/api/login"| User Login
POST| "/api/blogs"| Create Blog
GET| "/api/blogs"| Get Logged-in User's Blogs
GET| "/api/blogs/:id"| Get Blog by ID
PUT| "/api/blogs/:id"| Update Blog
DELETE| "/api/blogs/:id"| Delete Blog
GET| "/api/profile"| Get User Profile

⚙️ How to Run

1. Install Node.js.

2. Clone this repository.

3. Open the project folder in VS Code.

4. Install dependencies:
   
   "npm install"

5. Create a ".env" file and configure:
   
   "MONGODB_URI=your_mongodb_connection_string"
   
   "JWT_SECRET=your_secret_key"

6. Start the backend server:
   
   "node server.js"

7. Start the frontend:
   
   "npx.cmd http-server . -p 5500"

8. Open the application:
   
   "http://127.0.0.1:5500"

Backend URL: "http://localhost:5001"

📚 Internship Modules

- Module 1: Frontend Development
- Module 2: Backend Development and REST APIs
- Module 3: Database Integration
- Module 4: Update and Delete Operations
- Module 5: Authentication and Dashboard
- Module 6: Final Project, UI Improvements and Deployment

👩‍💻 Developed By

B.Tech Computer Science and Engineering Student

Internship: Codomax Digital Solutions

---

⭐ Thank you for visiting my project!