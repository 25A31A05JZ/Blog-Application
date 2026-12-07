const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./User");
const Blog = require("./Blog");

const app = express();
const PORT = 5001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch(err => console.log("MongoDB Error:", err.message));

// Home Route
app.get("/", (req, res) => {
    res.send("Blog Application Backend is Running!");
});

// User Registration
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration successful!"
        });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({
            message: "Registration failed"
        });
    }
});

// User Login
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
console.log("Login request received:", email);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.json({
            message: "Login successful!",
            name: user.name
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Create Blog
app.post("/api/blogs", async (req, res) => {
    try {
        const { title, content, author } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const newBlog = await Blog.create({
            title,
            content,
            author: author || "Guest"
        });

        res.status(201).json({
            message: "Blog created successfully!",
            blog: newBlog
        });

    } catch (error) {
        console.error("Blog Creation Error:", error);
        res.status(500).json({
            message: "Blog creation failed"
        });
    }
});

// Get All Blogs
app.get("/api/blogs", async (req, res) => {
    try {
        console.log("Database status:", mongoose.connection.readyState);

        const blogs = await Blog.find().sort({ createdAt: -1 });

        console.log("Blogs found:", blogs.length);

        res.status(200).json({
            message: "Blogs fetched successfully!",
            blogs: blogs
        });

    } catch (error) {
        console.error("Fetch Blogs Error:", error.message);
        res.status(500).json({
            message: "Unable to fetch blogs",
            error: error.message
        });
    }
});

// Get Individual Blog
app.get("/api/blogs/:id", async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.json({ blog });

    } catch (error) {
        console.error("Individual Blog Error:", error);
        res.status(400).json({
            message: "Invalid blog ID"
        });
    }
});
console.log("UPDATE ROUTE LOADED");
// Update Blog
app.put("/api/blogs/:id", async (req, res) => {
    try {
        const { title, content } = req.body;

        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            { title, content },
            { new: true, runValidators: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.json({
            message: "Blog updated successfully!",
            blog: updatedBlog
        });

    } catch (error) {
        console.error("Update Blog Error:", error);
        res.status(400).json({
            message: "Blog update failed"
        });
    }
});
// Delete Blog
app.delete("/api/blogs/:id", async (req, res) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

        if (!deletedBlog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.json({
            message: "Blog deleted successfully!",
            blog: deletedBlog
        });

    } catch (error) {
        console.error("Delete Blog Error:", error);
        res.status(400).json({
            message: "Blog deletion failed"
        });
    }
});
// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});