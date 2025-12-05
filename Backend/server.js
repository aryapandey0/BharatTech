const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const courseRoutes = require("./routes/courseRoutes");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db"); 
dotenv.config(); 

const app = express();


app.use(express.json()); 
 
app.use("/public", express.static("public"));


app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true,              
    methods: ["GET", "POST", "PUT","PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.options("", cors()); // Handle preflight requests globally
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173"); // Allow frontend
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.header("Access-Control-Allow-Headers", "Authorization, Content-Type");
  next();
});

connectDB();

const userRoutes= require("./routes/userRoutes")
app.use("/api/courses",courseRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/user",userRoutes);
// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});