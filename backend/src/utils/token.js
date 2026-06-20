import jwt from "jsonwebtoken";

console.log("JWT_SECRET =", process.env.JWT_SECRET); // 👈 ADD THIS

export const generateAccessToken = (user) => {
  return jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
};

export const generateRefreshToken = (user) => {
  return jwt.sign(
    { userId: user.id },
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" }
  );
};