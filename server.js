const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static("public"));

// Custom middleware to verify working hours
const checkWorkingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  // Check if it's Monday to Friday (1-5) and between 9 AM and 5 PM
  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.status(403).render("closed", {
      currentDay: now.toLocaleDateString("en-US", { weekday: "long" }),
      currentTime: now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
  }
};

// Apply middleware to all routes
app.use(checkWorkingHours);

// Routes
app.get("/", (req, res) => {
  res.render("home", { page: "home" });
});

app.get("/services", (req, res) => {
  res.render("services", { page: "services" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { page: "contact" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("Available Monday-Friday, 9 AM - 5 PM");
});
