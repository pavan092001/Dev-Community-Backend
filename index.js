const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const authRoute = require("./routes/auth");
const userRoute = require("./routes/users");
const postsRoute = require("./routes/posts");
const categoryRoute = require("./routes/categories");

dotenv.config();

/* ========================
   CORS CONFIGURATION
======================== */
app.use(cors({
  origin: "http://localhost:5173",  // Vite frontend
  credentials: true
}));

/* ========================
   MIDDLEWARES
======================== */
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "/images")));

/* ========================
   DATABASE CONNECTION
======================== */
const MONGO_URL = process.env.MONGO_URL || process.env.MONGODB_URI;

const connectDB = async () => {
  try {
    if (!MONGO_URL) {
      throw new Error("Missing MongoDB connection string. Set MONGO_URL in .env");
    }
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err.message || err);
    process.exit(1);
  }
};

connectDB();

/* ========================
   MULTER CONFIG
======================== */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "images");
  },
  filename: (req, file, cb) => {
    cb(null, req.body.name);
  },
});

const upload = multer({ storage });

app.post("/api/upload", upload.single("file"), (req, res) => {
  res.status(200).json("File has been uploaded");
});

/* ========================
   ROUTES
======================== */
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/posts", postsRoute);
app.use("/api/categories", categoryRoute);

/* ========================
   SERVER
======================== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});