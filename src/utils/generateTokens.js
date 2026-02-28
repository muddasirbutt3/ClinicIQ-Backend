import jwt from "jsonwebtoken";
const ACCESS_SECRET = process.env.ACCESS_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;
const RESET_SECRET = process.env.RESET_SECRET;
function generateAccessToken(user) {
  return jwt.sign(
    {
      userId: user?._id,
      role: user?.role,
    },
    ACCESS_SECRET,
    { expiresIn: "1d" },
  );
}
function generateRefreshToken(user) {
  return jwt.sign(
    {
      userId: user?._id,
    },
    REFRESH_SECRET,
    { expiresIn: "30d" },
  );
}
function generateResetPasswordToken(email) {
  return jwt.sign(
    {
      email,
    },
    RESET_SECRET,
    { expiresIn: "15min" },
  );
}
export {
  generateAccessToken,
  generateRefreshToken,
  generateResetPasswordToken,
};
