import "dotenv/config";
import http from "http";
import app from "./app.js";
import connectDB from "./config/db.config.js";
const PORT = process.env.PORT || 3000;
const server = http.createServer(app);

connectDB();

server.listen(3000, () => {
  console.log(`Server is running on http://localhost:${PORT}/`);
});
