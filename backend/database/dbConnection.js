import mongoose from "mongoose";

export const dbConnection = () => {
  mongoose
    .connect(process.env.MONGO_URI, { dbName: "ROOM_RENTAL" })
    .then(() => console.log("Database connected"))
    .catch((err) => console.log("Database error:", err.message));
};