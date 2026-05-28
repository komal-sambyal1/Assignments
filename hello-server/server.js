const express = require("express");

const app = express();
const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to my server 🚀");
});

// About Route
app.get("/about", (req, res) => {
    res.send("This is the About page");
});

// Contact Route
app.get("/contact", (req, res) => {
    res.send("Contact us at: example@email.com");
});

// Services Route
app.get("/services", (req, res) => {
    res.send("We provide web development services");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});