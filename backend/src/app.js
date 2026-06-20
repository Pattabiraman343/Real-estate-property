import dotenv from "dotenv";
dotenv.config({ path: ".env" });
import express from "express";
import pool from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { apiLimiter } from "./middleware/rateLimit.js";

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(apiLimiter);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);
app.use("/uploads", express.static("uploads"));
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(helmet());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/inquiries", inquiryRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Server Running" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});