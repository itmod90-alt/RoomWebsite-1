import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please enter room title"],
    minLength: [5, "Title must be at least 5 characters"],
    maxLength: [80, "Title cannot exceed 80 characters"],
  },
  description: {
    type: String,
    required: [true, "Please enter description"],
    minLength: [20, "Description must be at least 20 characters"],
  },
  city: { type: String, required: [true, "Please enter city"] },
  area: { type: String, required: [true, "Please enter area"] },
  address: { type: String, required: [true, "Please enter address"] },
  rent: { type: Number, required: [true, "Please enter rent"], min: 0 },
  deposit: { type: Number, default: 0, min: 0 },
  roomType: {
    type: String,
    required: [true, "Please select room type"],
    enum: ["Single", "Double", "PG", "1BHK", "2BHK"],
  },
  suitableFor: {
    type: String,
    required: [true, "Please select suitable for"],
    enum: ["Gents", "Ladies", "Family"],
  },
  furnished: {
    type: String,
    enum: ["Yes", "No"],
    default: "No",
  },
  facilities: [{ type: String }],
  images: [
    {
      public_id: String,
      url: String,
    },
  ],
  isAvailable: { type: Boolean, default: true },
  postedBy: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  postedOn: { type: Date, default: Date.now },
});

export const Room = mongoose.model("Room", roomSchema);