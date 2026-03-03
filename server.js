const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Fake database (for demo)
const users = [
    { username: "asha", password: "123456" }
];

// ===== LOGIN API =====
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const user = users.find(
        (u) => u.username === username && u.password === password
    );

    if (user) {
        return res.json({
            success: true,
            message: "Login successful"
        });
    } else {
        return res.status(401).json({
            success: false,
            message: "Invalid username or password"
        });
    }
});

// ===== START SERVER =====
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});