import ApiError from "../utils/ApiError.js";

function errorMiddleware(err, req, res, next) {
  console.error(err);
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email is already taken.",
    });
  }
  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      message: err.message,
      errors: err.errors,
      success: err.success,
    });
  }
  res.status(500).json({
    message: err.message,
    success: false,
  });
}

export default errorMiddleware;
