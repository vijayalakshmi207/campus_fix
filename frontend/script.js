
const API_URL = "https://campus-fix-9zft.onrender.com/api";

// =====================================
// STUDENT REGISTRATION
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const user = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            password: document.getElementById("password").value
        };

        const message = document.getElementById("message");

        try {
            const response = await fetch(`${API_URL}/users/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            });

            const data = await response.json();

            if (response.ok) {
                message.style.color = "green";
                message.textContent =
                    "Registration successful! Please login.";

                registerForm.reset();

            } else {
                message.style.color = "red";
                message.textContent =
                    data.message || data.error || "Registration failed.";
            }

        } catch (error) {
            message.style.color = "red";
            message.textContent =
                "Cannot connect to server. Check backend.";
        }
    });
}


// =====================================
// USER LOGIN
// =====================================


// =====================================
// USER LOGIN
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const user = {
            email: document.getElementById("email").value.trim(),
            password: document.getElementById("password").value
        };

        const message = document.getElementById("message");

        const isAdminLogin = window.location.pathname
            .endsWith("admin-login.html");

        try {
            const response = await fetch(`${API_URL}/users/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            });

            const data = await response.json();

            if (response.ok) {

                // Check selected login role
                if (isAdminLogin && data.role !== "ADMIN") {
                    message.style.color = "red";
                    message.textContent =
                        "Access denied. Please use an admin account.";
                    return;
                }

                if (!isAdminLogin && data.role !== "STUDENT") {
                    message.style.color = "red";
                    message.textContent =
                        "Please use the Admin Login page.";
                    return;
                }

                localStorage.setItem("token", data.token);
                localStorage.setItem("userRole", data.role);
                localStorage.setItem("userName", data.name);
                localStorage.setItem("userEmail", data.email);

                if (data.role === "ADMIN") {
                    window.location.href = "admin.html";
                } else {
                    window.location.href = "student.html";
                }

            } else {
                message.style.color = "red";
                message.textContent =
                    data.error || data.message ||
                    "Invalid email or password.";
            }

        } catch (error) {
            message.style.color = "red";
            message.textContent =
                "Cannot connect to server. Check backend.";
        }
    });
}


// =====================================
// STUDENT PAGE AUTHENTICATION
// =====================================


// =====================================
// STUDENT DASHBOARD AUTHENTICATION
// =====================================

const isAdminPage =
    document.body.classList.contains("admin-dashboard");

const isStudentPage =
    !isAdminPage && (
        document.body.classList.contains("student-dashboard") ||
        document.getElementById("newComplaintForm") ||
        document.getElementById("complaints")
    );

if (isStudentPage) {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");

    if (!token || role !== "STUDENT") {
        window.location.href = "index.html";

    } else {

        const welcome = document.getElementById("welcome");
        const userName =
            localStorage.getItem("userName") || "Student";

        if (welcome) {
            welcome.textContent = "Welcome back, " + userName + "!";
        }

        const profile = document.querySelector(".profile-circle");

        if (profile) {
            profile.textContent =
                userName.charAt(0).toUpperCase();
        }
    }
}


// =====================================
// ADMIN DASHBOARD AUTHENTICATION
// =====================================

if (isAdminPage) {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");

    if (!token || role !== "ADMIN") {
        window.location.href = "admin-login.html";

    } else {

        const adminWelcome =
            document.getElementById("adminWelcome");

        const adminName =
            localStorage.getItem("userName") || "Admin";

        if (adminWelcome) {
            adminWelcome.textContent =
                "Welcome back, " + adminName + "!";
        }
    }
}


// =====================================
// LOGOUT
// =====================================

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");

    window.location.href = "index.html";
}


// =====================================
// SHOW COMPLAINT FORM
// =====================================

function showComplaintForm() {

    const form = document.getElementById("complaintForm");

    if (form) {
        form.style.display = "block";
        form.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// =====================================
// SUBMIT COMPLAINT
// =====================================

const newComplaintForm =
    document.getElementById("newComplaintForm");

if (newComplaintForm) {

    newComplaintForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const message = document.getElementById("message");
        const token = localStorage.getItem("token");

        const complaint = {
            title: document.getElementById("title").value.trim(),
            description: document.getElementById("description").value.trim(),
            category: document.getElementById("category").value
        };

        try {

            const response = await fetch(`${API_URL}/complaints`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify(complaint)
            });

            const data = await response.json();

            if (response.ok) {

                message.style.color = "green";
                message.textContent =
                    "Complaint submitted successfully!";

                newComplaintForm.reset();

            } else {

                message.style.color = "red";
                message.textContent =
                    data.message || data.error ||
                    "Complaint submission failed.";
            }

        } catch (error) {

            message.style.color = "red";
            message.textContent =
                "Cannot connect to backend.";
        }
    });
}


// =====================================
// VIEW MY COMPLAINTS
// =====================================

async function loadMyComplaints() {

    const container = document.getElementById("complaints");
    const token = localStorage.getItem("token");

    if (!container || !token) return;

    container.textContent = "Loading complaints...";

    try {

        const response = await fetch(`${API_URL}/complaints/my`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            container.textContent =
                "Unable to load complaints. Please login again.";
            return;
        }

        const complaints = await response.json();

        container.replaceChildren();

        const heading = document.createElement("h3");
        heading.textContent = "My Complaints";

        container.appendChild(heading);

        if (complaints.length === 0) {

            const empty = document.createElement("p");

            empty.textContent =
                "You have not submitted any complaints yet.";

            container.appendChild(empty);
            return;
        }

        complaints.forEach(complaint => {

            const card = document.createElement("div");

            card.style.cssText = `
                background: white;
                padding: 22px;
                margin: 16px 0;
                border-radius: 12px;
                border: 1px solid #e8e5f2;
                box-shadow: 0 3px 12px rgba(30,25,100,0.05);
            `;

            const title = document.createElement("h3");
            title.textContent = complaint.title;

            const description = document.createElement("p");
            description.textContent = complaint.description;

            const category = document.createElement("p");
            category.textContent =
                "Category: " + complaint.category;

            const status = document.createElement("p");
            status.textContent =
                "Status: " + complaint.status;

            status.style.fontWeight = "bold";

            card.append(
                title,
                description,
                category,
                status
            );

            container.appendChild(card);
        });

    } catch (error) {

        container.textContent =
            "Cannot connect to backend.";
    }
}


// =====================================
// AUTOMATICALLY LOAD MY COMPLAINTS
// =====================================

if (document.getElementById("complaints")) {
    loadMyComplaints();
}


// =====================================
// ADMIN: LOAD ALL COMPLAINTS
// =====================================

async function loadAdminComplaints() {

    const container =
        document.getElementById("adminComplaints");

    if (!container) return;

    const token = localStorage.getItem("token");

    if (!token ||
        localStorage.getItem("userRole") !== "ADMIN") {

        window.location.href = "index.html";
        return;
    }

    container.textContent = "Loading complaints...";

    try {

        const response = await fetch(`${API_URL}/complaints`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load complaints.");
        }

        const complaints = await response.json();

        container.replaceChildren();

        if (complaints.length === 0) {
            container.textContent =
                "No complaints submitted yet.";
            return;
        }

        complaints.forEach(complaint => {

            // Complaint card
            const card = document.createElement("div");

            card.style.cssText = `
                background: white;
                padding: 24px;
                margin-bottom: 18px;
                border: 1px solid #eeedf5;
                border-radius: 14px;
                box-shadow: 0 4px 15px rgba(40,30,90,0.04);
            `;

            // Complaint title
            const title = document.createElement("h3");
            title.textContent = complaint.title;

            // Description
            const description = document.createElement("p");
            description.textContent = complaint.description;

            // Category
            const category = document.createElement("p");
            category.textContent =
                "Category: " + complaint.category;

            // Student email
            const student = document.createElement("p");
            student.textContent =
                "Student: " +
                (complaint.userEmail || "Not available");

            // Current status
            const currentStatus = document.createElement("p");
            currentStatus.textContent =
                "Current Status: " + complaint.status;

            currentStatus.style.fontWeight = "bold";

            // Status dropdown
            const statusSelect = document.createElement("select");

            statusSelect.style.cssText = `
                padding: 10px;
                border: 1px solid #ddd;
                border-radius: 8px;
                margin-top: 10px;
            `;

            ["PENDING", "IN_PROGRESS", "RESOLVED"].forEach(value => {

                const option = document.createElement("option");

                option.value = value;
                option.textContent = value.replace("_", " ");

                statusSelect.appendChild(option);
            });

            statusSelect.value = complaint.status;

            // Update button
            const updateButton = document.createElement("button");

            updateButton.textContent = "Update Status";

            updateButton.style.cssText = `
                padding: 10px 18px;
                margin-left: 10px;
                background: #6c55c9;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
            `;

            // Update complaint status
            updateButton.addEventListener("click", async () => {

                updateButton.disabled = true;
                updateButton.textContent = "Updating...";

                try {

                    const updateResponse = await fetch(
                        `${API_URL}/complaints/${complaint.id}`,
                        {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json",
                                "Authorization": "Bearer " + token
                            },
                            body: JSON.stringify({
                                status: statusSelect.value
                            })
                        }
                    );

                    if (!updateResponse.ok) {
                        throw new Error("Status update failed.");
                    }

                    alert(
                        "Complaint status updated successfully!"
                    );

                    await loadAdminComplaints();

                } catch (error) {

                    alert(error.message);

                    updateButton.disabled = false;
                    updateButton.textContent = "Update Status";
                }
            });

            // Add elements to card
            card.append(
                title,
                description,
                category,
                student,
                currentStatus,
                statusSelect,
                updateButton
            );

            container.appendChild(card);
        });

    } catch (error) {

        container.textContent = error.message;
    }
}


// =====================================
// AUTOMATICALLY LOAD ADMIN COMPLAINTS
// =====================================

if (document.getElementById("adminComplaints")) {
    loadAdminComplaints();
}

// =====================================
// ADMIN SEARCH & FILTER COMPLAINTS
// =====================================

const searchButton = document.getElementById("searchButton");

if (searchButton) {

    searchButton.addEventListener("click", async function () {

        const category = document.getElementById("category").value;
        const status = document.getElementById("status").value;

        const results = document.getElementById("searchResults");

        const token = localStorage.getItem("token");

        let url = `${API_URL}/complaints`;

        if (category && status) {
            url += `/search/filter?category=${encodeURIComponent(category)}&status=${encodeURIComponent(status)}`;
        } else if (category) {
            url += `/search?category=${encodeURIComponent(category)}`;
        } else if (status) {
            url += `/filter?status=${encodeURIComponent(status)}`;
        }

        results.innerHTML = "<p>Searching complaints...</p>";

        try {

            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (!response.ok) {
                results.innerHTML =
                    "<p>Unable to load complaints. Please try again.</p>";
                return;
            }

            const complaints = await response.json();

            if (!complaints.length) {
                results.innerHTML =
                    "<p>No complaints found for your selected filters.</p>";
                return;
            }

            results.innerHTML = complaints.map(complaint => `
                <div class="complaint-card">
                    <h3>${complaint.title}</h3>
                    <p>${complaint.description}</p>
                    <p><strong>Category:</strong> ${complaint.category}</p>
                    <p><strong>Student:</strong> ${complaint.userEmail}</p>
                    <p><strong>Status:</strong> ${complaint.status}</p>
                </div>
            `).join("");

        } catch (error) {
            results.innerHTML =
                "<p>Server connection failed.</p>";
        }
    });
}

// =====================================
// RESET ADMIN SEARCH FILTERS
// =====================================

const resetSearch = document.getElementById("resetSearch");

if (resetSearch) {
    resetSearch.addEventListener("click", function () {

        document.getElementById("category").value = "";
        document.getElementById("status").value = "";

        document.getElementById("searchResults").innerHTML = "";

    });
}

