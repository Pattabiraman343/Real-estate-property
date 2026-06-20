import { registerUser, loginUser } from "../services/authService.js";
import jwt from "jsonwebtoken";

/**
 * REGISTER
 */
export const register = async (req, res) => {
  try {
    const data = await registerUser(req.body);

    res.status(201).json({
      message: "User registered successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

/**
 * LOGIN
 */
export const login = async (req, res) => {
  try {
    const data = await loginUser(req.body);

    res.status(200).json({
      message: "Login successful",
      data,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

/**
 * REFRESH TOKEN
 */
export const refreshToken = (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(401).json({ message: "No refresh token" });
    }

    const decoded = jwt.verify(token, process.env.REFRESH_SECRET);

    const newAccessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.json({
      accessToken: newAccessToken,
    });
  } catch (err) {
    res.status(401).json({
      message: "Invalid refresh token",
    });
  }
};