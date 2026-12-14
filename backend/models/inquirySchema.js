import mongoose from "mongoose";
import validator from "validator";

const inquirySchema = new mongoose.Schema({
  roomId: {
    type: mongoose.Schema.ObjectId,
    ref: "Room",
    required: true,
  },
  ownerId: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  tenantId: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  name: { type: String, required: [true, "Please enter your name"] },
  email: {
    type: String,
    required: [true, "Please enter your email"],
    validate: [validator.isEmail, "Please enter a valid email"],
  },
  phone: { type: String, required: [true, "Please enter your phone"] },
  message: {
    type: String,
    required: [true, "Please enter a message"],
    maxLength: [500, "Message cannot exceed 500 characters"],
  },
  status: {
    type: String,
    enum: ["Pending", "Accepted", "Rejected"],
    default: "Pending",
  },
  createdAt: { type: Date, default: Date.now },
});

export const Inquiry = mongoose.model("Inquiry", inquirySchema);