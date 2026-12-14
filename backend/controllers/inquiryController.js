import { catchAsyncErrors } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/error.js";
import { Inquiry } from "../models/inquirySchema.js";
import { Room } from "../models/roomSchema.js";

export const sendInquiry = catchAsyncErrors(async (req, res, next) => {
  const { roomId, name, email, phone, message } = req.body;
  if (!roomId || !name || !email || !phone || !message) {
    return next(new ErrorHandler("Please fill all fields", 400));
  }

  const room = await Room.findById(roomId);
  if (!room) {
    return next(new ErrorHandler("Room not found", 404));
  }
  if (!room.isAvailable) {
    return next(new ErrorHandler("This room is no longer available", 400));
  }

  const already = await Inquiry.findOne({ roomId, tenantId: req.user._id });
  if (already) {
    return next(new ErrorHandler("You already sent an inquiry for this room", 400));
  }

  const inquiry = await Inquiry.create({
    roomId,
    ownerId: room.postedBy,
    tenantId: req.user._id,
    name, email, phone, message,
  });

  res.status(201).json({
    success: true,
    message: "Inquiry sent successfully",
    inquiry,
  });
});

export const getTenantInquiries = catchAsyncErrors(async (req, res, next) => {
  const inquiries = await Inquiry.find({ tenantId: req.user._id })
    .populate("roomId", "title city area rent images")
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, inquiries });
});

export const getOwnerInquiries = catchAsyncErrors(async (req, res, next) => {
  const inquiries = await Inquiry.find({ ownerId: req.user._id })
    .populate("roomId", "title city area rent images")
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, inquiries });
});

export const updateInquiryStatus = catchAsyncErrors(async (req, res, next) => {
  const { status } = req.body;
  if (!["Accepted", "Rejected", "Pending"].includes(status)) {
    return next(new ErrorHandler("Invalid status", 400));
  }

  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    return next(new ErrorHandler("Inquiry not found", 404));
  }
  if (inquiry.ownerId.toString() !== req.user._id.toString()) {
    return next(new ErrorHandler("Not allowed", 403));
  }

  inquiry.status = status;
  await inquiry.save();

  res.status(200).json({
    success: true,
    message: `Inquiry ${status}`,
    inquiry,
  });
});

export const deleteInquiry = catchAsyncErrors(async (req, res, next) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    return next(new ErrorHandler("Inquiry not found", 404));
  }
  const userId = req.user._id.toString();
  if (
    inquiry.tenantId.toString() !== userId &&
    inquiry.ownerId.toString() !== userId
  ) {
    return next(new ErrorHandler("Not allowed", 403));
  }

  await inquiry.deleteOne();
  res.status(200).json({ success: true, message: "Inquiry deleted" });
});