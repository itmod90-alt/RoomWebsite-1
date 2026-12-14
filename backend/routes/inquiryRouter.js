import express from "express";
import {
  sendInquiry, getTenantInquiries, getOwnerInquiries,
  updateInquiryStatus, deleteInquiry,
} from "../controllers/inquiryController.js";
import { isAuthenticated, isAuthorized } from "../middlewares/auth.js";

const router = express.Router();

router.post("/send", isAuthenticated, isAuthorized("Tenant"), sendInquiry);
router.get("/tenant/getall", isAuthenticated, isAuthorized("Tenant"), getTenantInquiries);
router.get("/owner/getall", isAuthenticated, isAuthorized("Owner"), getOwnerInquiries);
router.put("/status/:id", isAuthenticated, isAuthorized("Owner"), updateInquiryStatus);
router.delete("/delete/:id", isAuthenticated, deleteInquiry);

export default router;