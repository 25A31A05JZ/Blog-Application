// Protect Dashboard and Create Blog Page
const isPrivatePage =
    document.getElementById("blogList") ||
    document.getElementById("blogForm");

if (isPrivatePage && !localStorage.getItem("token")) {
    alert("Please login first!");
    window.location.href = "login.html";
}
const registerForm = document.querySelector("#registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.querySelector("#regName").value;
        const email = document.querySelector("#regEmail").value;
        const password = document.querySelector("#regPassword").value;

        try {
            const response = await fetch("https://blog-application-hb5b.onrender.com/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const result = await response.json();
            alert(result.message);

            if (response.ok) {
                window.location.href = "login.html";
            }
        } catch (error) {
            alert("Backend connection Sfailed!");
        }
    });
}

const loginForm = document.querySelector("#loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.querySelector("#loginEmail").value;
        const password = document.querySelector("#loginPassword").value;

        try {
            console.log("Login button clicked");
            const response = await fetch("https://blog-application-hb5b.onrender.com/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();
            alert(result.message);

            if (response.ok) {
    localStorage.setItem("token", result.token);
    localStorage.setItem("userName", result.name);
    localStorage.setItem("userId", result.userId);

    window.location.href = "dashboard.html";
}
        } catch (error) {
            alert("Backend connection failed!");
        }
    });
}
const blogForm = document.querySelector("#blogForm");

if (blogForm) {
    blogForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const title = document.querySelector("#blogTitle").value;
        const content = document.querySelector("#blogContent").value;
        const author = localStorage.getItem("userName") || "Guest";

        try {
            const response = await fetch("https://blog-application-hb5b.onrender.com/api/blogs", {
                method: "POST",
                headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + localStorage.getItem("token")
},
                body: JSON.stringify({ title, content, author })
            });

            const result = await response.json();
            alert(result.message);

            if (response.ok) {
                window.location.href = "dashboard.html";
            }
        } catch (error) {
            alert("Backend connection failed!");
        }
    });
}
const blogList = document.getElementById("blogList");

if (blogList) {
    async function loadBlogs() {
        try {
         const response = await fetch("https://blog-application-hb5b.onrender.com/api/blogs", {
    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }
});
const result = await response.json();
            blogList.innerHTML = "";

            if (!result.blogs || result.blogs.length === 0) {
                blogList.textContent = "No blogs published yet.";
                return;
            }

            result.blogs.forEach(function(blog) {
                const card = document.createElement("div");
                card.className = "dashboard-card";

                const title = document.createElement("h3");
                title.textContent = blog.title;

                const content = document.createElement("p");
                content.textContent = blog.content;

                const author = document.createElement("small");
                author.textContent = "By " + blog.author;

                const editBtn = document.createElement("button");
                editBtn.textContent = "Edit";
                editBtn.className = "btn";

                editBtn.onclick = async function() {
                    const newTitle = prompt("Enter new blog title:", blog.title);
                    if (newTitle === null || !newTitle.trim()) return;

                    const newContent = prompt("Enter new blog content:", blog.content);
                    if (newContent === null || !newContent.trim()) return;

                    const response = await fetch(
                        `https://blog-application-hb5b.onrender.com/api/blogs/${blog._id}`,
                        {
                            method: "PUT",
                            headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + localStorage.getItem("token")
},
                            body: JSON.stringify({
                                title: newTitle,
                                content: newContent
                            })
                        }
                    );

                    const result = await response.json();
                    alert(result.message);
                    loadBlogs();
                };

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.className = "btn";

                deleteBtn.onclick = async function() {
                    if (!confirm("Are you sure you want to delete this blog?")) return;

                    const response = await fetch(
                        `https://blog-application-hb5b.onrender.com/api/blogs/${blog._id}`,
                        {
    method: "DELETE",
    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }
}
                    );

                    const result = await response.json();
                    alert(result.message);
                    loadBlogs();
                };

                card.appendChild(title);
                card.appendChild(content);
                card.appendChild(author);
                card.appendChild(editBtn);
                card.appendChild(deleteBtn);

                blogList.appendChild(card);
            });

        } catch (error) {
            blogList.textContent = "Unable to load blogs. Please check the server.";
        }
    }

    loadBlogs();
}
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        localStorage.removeItem("token");
        localStorage.removeItem("userName");
        localStorage.removeItem("userId");

        alert("Logged out successfully!");
        window.location.href = "login.html";
    });
}
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

if (profileName && profileEmail) {
    async function loadProfile() {
        try {
            const response = await fetch("https://blog-application-hb5b.onrender.com/api/profile", {
                headers: {
                    "Authorization": "Bearer " + localStorage.getItem("token")
                }
            });

            const result = await response.json();

            if (response.ok) {
                profileName.textContent = "Name: " + result.user.name;
                profileEmail.textContent = "Email: " + result.user.email;
            } else {
                alert("Please login again.");
                localStorage.clear();
                window.location.href = "login.html";
            }
        } catch (error) {
            alert("Unable to load profile.");
        }
    }

    loadProfile();
}