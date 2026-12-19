const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
 const jwt = require("jsonwebtoken");
const User = require("./User");
const Blog = require("./Blog");

const app = express();
const PORT = 5001;

// Middleware
app.use(cors());
app.use(express.json());
// JWT Authentication Middleware
function verifyToken(req, res, next) {
    const authHeader = req.headers["authorization"];

    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Access denied. Please login first."
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                message: "Invalid or expired token."
            });
        }

        req.user = decoded;
        next();
    });
}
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
// User Login with JWT Authentication
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful!",
            token: token,
            name: user.name,
            userId: user._id
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Create Blog with JWT Authentication
app.post("/api/blogs", verifyToken, async (req, res) => {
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
            author: author || "Guest",
            userId: req.user.userId
        });
 console.log("SAVED BLOG USER ID:", newBlog.userId);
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
// Get Logged-in User's Blogs
app.get("/api/blogs", verifyToken, async (req, res) => {
    try {
        const blogs = await Blog.find({
            userId: req.user.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Blogs fetched successfully!",
            blogs: blogs
        });

    } catch (error) {
        console.error("Fetch Blogs Error:", error.message);
        res.status(500).json({
            message: "Unable to fetch blogs"
        });
    }
});
console.log("PROFILE ROUTE LOADED");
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
app.put("/api/blogs/:id", verifyToken, async (req, res) => {
    try {
        const { title, content } = req.body;

        const updatedBlog = await Blog.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.userId
            },
            { title, content },
            { new: true, runValidators: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({
                message: "Blog not found or unauthorized"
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
app.delete("/api/blogs/:id", verifyToken, async (req, res) => {
    try {
        const deletedBlog = await Blog.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!deletedBlog) {
            return res.status(404).json({
                message: "Blog not found or unauthorized"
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
// Get Logged-in User Profile
app.get("/api/profile", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Profile fetched successfully!",
            user: user
        });

    } catch (error) {
        console.error("Profile Error:", error);
        res.status(500).json({
            message: "Unable to fetch profile"
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});