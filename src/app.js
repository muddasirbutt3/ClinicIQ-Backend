import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import router from "./routes/index.js";
import errorMiddleware from "./middlewares/globalError.middleware.js";
import passport from "passport";
import rateLimit from "express-rate-limit";
const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  }),
);
app.use(passport.initialize());

app.use("/api", router);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Everything is working fine.",
    success: true,
  });
});

app.use(errorMiddleware);

export default app;
