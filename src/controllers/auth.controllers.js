import { alertUser, options, requestResetHTML } from "../constant.js";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  generateAccessToken,
  generateRefreshToken,
  generateResetPasswordToken,
} from "../utils/generateTokens.js";
import sendMail from "../utils/sendmail.js";
const REFRESH_SECRET = process.env.REFRESH_SECRET;
const RESET_SECRET = process.env.RESET_SECRET;

function generateTokens(user) {
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  return [accessToken, refreshToken];
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }
  const isMatch = user.isPasswordCorrect(password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password");
  }
  const [accessToken, refreshToken] = generateTokens(user);
  user.refreshTokens.push(refreshToken);
  await user.save();
  res.cookie("refreshToken", refreshToken, {
    ...options,
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
  const { password: abc, __v, ...safeUser } = user;
  new ApiResponse(200, "User logged in successfully", {
    user: safeUser,
    token: accessToken,
  }).send(res);
}
export async function signup(req, res) {
  const { email, password, username } = req.body;
  console.log(req.body);

  const user = await User.create({
    email,
    password,
    username,
  });
  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.__v;

  const [accessToken, refreshToken] = generateTokens(user);
  user.refreshTokens.push(refreshToken);
  await user.save();
  res.cookie("refreshToken", refreshToken, {
    ...options,
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
  new ApiResponse(200, "User created successfully", {
    user: userObj,
    token: accessToken,
  }).send(res);
}
export async function logout(req, res) {
  const oldToken = req.cookies.refreshToken;
  if (!oldToken) {
    throw new ApiError(400, "Token not provided");
  }
  const decoded = jwt.decode(oldToken, REFRESH_SECRET);
  const user = await User.findById(decoded?.userId);
  if (!user) {
    throw new ApiError(400, "User not found");
  }

  user.refreshTokens = user.refreshTokens.filter((t) => t !== oldToken);
  await user.save();

  res.clearCookie("refreshToken");
  new ApiResponse(200, "User logout successfully").send(res);
}
export async function refreshToken(req, res) {
  const { refreshToken: oldToken } = req.cookies;
  if (!oldToken) {
    throw new ApiError(403, "Refresh token missing");
  }
  jwt.verify(oldToken, REFRESH_SECRET);
  const user = await User.findOne({ refreshTokens: oldToken });
  if (!user) {
    throw new ApiError(403, "Refresh token was revoked");
  }
  const [accessToken, refreshToken] = generateTokens(user);
  await User.updateOne(
    { _id: user._id },
    { $pull: { refreshTokens: oldToken } },
  );
  await User.updateOne(
    { _id: user._id },
    { $push: { refreshTokens: refreshToken } },
  );

  res.cookie("refreshToken", refreshToken, {
    ...options,
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
  new ApiResponse(200, "Token refresh successfully.", {
    token: accessToken,
    user,
  }).send(res);
}
export async function requestReset(req, res) {
  const { email } = req.body;
  if (!email) {
    throw new ApiError(400, "Email not provided");
  }
  const user = await User.findOne({ email });

  if (user) {
    const token = generateResetPasswordToken(email);
    user.resetPasswordToken = token;
    await user.save();
    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${token}`;
    const html = requestResetHTML(resetUrl);

    const result = await sendMail(email, "Reset Password", html);
    console.log(result.response);
  }
  return new ApiResponse(
    200,
    "If the email exists, a reset link has been sent.",
  ).send(res);
}
export async function resetPassword(req, res) {
  const { token, password } = req.body;
  if (!token || !password) {
    throw new ApiError(400, "Token and password are required");
  }
  const decoded = jwt.verify(token, RESET_SECRET);

  const user = await User.findOne({ email: decoded?.email });
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  user.password = password;
  user.resetPasswordToken = undefined;
  await user.save();

  const html = alertUser();
  const result = await sendMail(
    decoded?.email,
    "Alert your password is reset",
    html,
  );
  console.log(result.response);
  return new ApiResponse(200, "Password reset successfully", user).send(res);
}
