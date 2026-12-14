import { catchAsyncErrors } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/error.js";
import { Room } from "../models/roomSchema.js";
import cloudinary from "cloudinary";

export const postRoom = catchAsyncErrors(async (req, res, next) => {
  const {
    title, description, city, area, address,
    rent, deposit, roomType, suitableFor, furnished,
  } = req.body;

  let { facilities } = req.body;

  if (!title || !description || !city || !area || !address || !rent || !roomType || !suitableFor) {
    return next(new ErrorHandler("Please fill all required fields", 400));
  }

  if (typeof facilities === "string") {
    facilities = facilities.split(",").map((f) => f.trim()).filter(Boolean);
  }

  const images = [];
  if (req.files && req.files.images) {
    const files = Array.isArray(req.files.images)
      ? req.files.images
      : [req.files.images];

    if (files.length > 5) {
      return next(new ErrorHandler("Maximum 5 images allowed", 400));
    }

    for (const file of files) {
      const allowed = ["image/png", "image/jpeg", "image/webp"];
      if (!allowed.includes(file.mimetype)) {
        return next(new ErrorHandler("Only PNG, JPG, WEBP images allowed", 400));
      }
      const result = await cloudinary.v2.uploader.upload(file.tempFilePath, {
        folder: "room_rental",
      });
      images.push({ public_id: result.public_id, url: result.secure_url });
    }
  }

  const room = await Room.create({
    title, description, city, area, address,
    rent, deposit, roomType, suitableFor, furnished,
    facilities, images,
    postedBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Room posted successfully",
    room,
  });
});

export const getAllRooms = catchAsyncErrors(async (req, res, next) => {
  const { city, minRent, maxRent, roomType, suitableFor, furnished, keyword } = req.query;
  const query = { isAvailable: true };

  if (city) query.city = new RegExp(city, "i");
  if (roomType) query.roomType = roomType;
  if (suitableFor) query.suitableFor = suitableFor;
  if (furnished) query.furnished = furnished;
  if (minRent || maxRent) {
    query.rent = {};
    if (minRent) query.rent.$gte = Number(minRent);
    if (maxRent) query.rent.$lte = Number(maxRent);
  }
  if (keyword) {
    query.$or = [
      { title: new RegExp(keyword, "i") },
      { area: new RegExp(keyword, "i") },
    ];
  }

  const rooms = await Room.find(query).sort({ postedOn: -1 });
  res.status(200).json({ success: true, count: rooms.length, rooms });
});

export const getSingleRoom = catchAsyncErrors(async (req, res, next) => {
  const room = await Room.findById(req.params.id).populate(
    "postedBy",
    "name email phone"
  );
  if (!room) {
    return next(new ErrorHandler("Room not found", 404));
  }
  res.status(200).json({ success: true, room });
});

export const getMyRooms = catchAsyncErrors(async (req, res, next) => {
  const rooms = await Room.find({ postedBy: req.user._id }).sort({ postedOn: -1 });
  res.status(200).json({ success: true, rooms });
});

export const updateRoom = catchAsyncErrors(async (req, res, next) => {
  let room = await Room.findById(req.params.id);
  if (!room) {
    return next(new ErrorHandler("Room not found", 404));
  }
  if (room.postedBy.toString() !== req.user._id.toString()) {
    return next(new ErrorHandler("You can only edit your own rooms", 403));
  }

  const allowedFields = [
    "title", "description", "city", "area", "address", "rent",
    "deposit", "roomType", "suitableFor", "furnished", "facilities", "isAvailable",
  ];
  const updates = {};
  allowedFields.forEach((f) => {
    if (req.body[f] !== undefined) updates[f] = req.body[f];
  });

  room = await Room.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: "Room updated successfully",
    room,
  });
});

export const deleteRoom = catchAsyncErrors(async (req, res, next) => {
  const room = await Room.findById(req.params.id);
  if (!room) {
    return next(new ErrorHandler("Room not found", 404));
  }
  if (room.postedBy.toString() !== req.user._id.toString()) {
    return next(new ErrorHandler("You can only delete your own rooms", 403));
  }

  for (const img of room.images) {
    await cloudinary.v2.uploader.destroy(img.public_id);
  }
  await room.deleteOne();

  res.status(200).json({ success: true, message: "Room deleted successfully" });
});