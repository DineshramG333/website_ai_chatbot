require("dotenv").config();

const express = require("express");
const cors = require("cors");

const chatRoutes = require("./routes/chat");

const app = express();

const PORT = process.env.PORT || 3001;

// Allow requests from our React frontend
app.use(
  cors({
    origin:
      process.env.FRONTEND_URL ||
      "http://localhost:5173",
  })
);

// Allow the server to understand JSON
app.use(express.json({ limit: "50kb" }));

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "AI Chatbot Backend is running!",
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
  });
});

// Chat API
app.use("/api/chat", chatRoutes);

// Handle unexpected errors
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Internal server error",
  });
});

// Start the backend server
app.listen(PORT, () => {
  console.log(
    `Backend running at http://localhost:${PORT}`
  );
});