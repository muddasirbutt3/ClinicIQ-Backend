import express from "express";
import auth from "./auth.routes.js";
const router = express.Router();

router.get("/", auth);

// const updateData = {};

// if (email) updateData.email = email;
// if (password) updateData.password = password;
// if (username) updateData.username = username;

// await User.findByIdAndUpdate(_id, updateData);

export default router;
