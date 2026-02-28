import express from "express";
import {
  login,
  logout,
  refreshToken,
  requestReset,
  resetPassword,
  signup,
} from "../controllers/auth.controllers.js";
import asyncHandler from "../utils/asyncHandler.js";
import passport from "passport";
import validate from "../middlewares/validate.middleware.js";
import { loginSchema, signSchema } from "../validator/auth.validator.js";
const router = express.Router();

router.post("/login", validate(loginSchema), asyncHandler(login));
router.post("/signup", validate(signSchema), asyncHandler(signup));
router.post("/logout", asyncHandler(logout));
router.post("/refresh-token", asyncHandler(refreshToken));
router.post("/request-reset", asyncHandler(requestReset));
router.post("/reset-password", asyncHandler(resetPassword));

router.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account",
  }),
);

router.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/dashboard");
  },
);

router.get(
  "/auth/github",
  passport.authenticate("github", { scope: ["user:email"] }),
);

router.get(
  "/auth/github/callback",
  passport.authenticate("github", {
    failureRedirect: "http://localhost:3000/login",
  }),
  (req, res) => {
    res.redirect("http://localhost:3000/dashboard");
  },
);
export default router;
