import express from "express";
import auth from "./auth.routes.js";
import user from "./user.route.js";
const router = express.Router();

router.use("/auth", auth);
router.use("/user", user);

export default router;
