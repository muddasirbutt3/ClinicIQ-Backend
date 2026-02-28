import mongoose from "mongoose";
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME;

mongoose.connection.on("connected", () => {
  console.log("DB connect successfully ✅");
});

mongoose.connection.on("error", (err) => {
  console.error("connection error ❌:", err);
});

mongoose.connection.on("disconnected", () => {
  console.log("disconnected");
});
async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME,
    });
  } catch (err) {
    process.exit(1);
  }
}

export default connectDB;
// import mongoose from "mongoose";

// const MONGODB_URI = process.env.MONGODB_CONNECTION_URI;

// if (!MONGODB_URI) throw new Error("Missing MONGODB_URI");
// let cached = global.mongoose;
// if (!cached) cached = global.mongoose = { conn: null, promise: null };

// mongoose.connection.on("connected", () => {
//   console.log("MongoDB connected successfully");
// });

// async function connectDB() {
//   if (cached.conn) return cached.conn;

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(MONGODB_URI, {
//       dbName: process.env.MONGODB_DB_NAME,
//       bufferCommands: false,
//       maxPoolSize: 5,
//       serverSelectionTimeoutMS: 5000,
//     });
//   }

//   cached.conn = await cached.promise;
//   return cached.conn;
// }

// export default connectDB;

