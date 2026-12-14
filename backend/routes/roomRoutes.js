import express from "express";
import {
  postRoom, getAllRooms, getSingleRoom,
  getMyRooms, updateRoom, deleteRoom,
} from "../controllers/roomController.js";
import { isAuthenticated, isAuthorized } from "../middlewares/auth.js";

const router = express.Router();

router.get("/getall", getAllRooms);
router.post("/post", isAuthenticated, isAuthorized("Owner"), postRoom);
router.get("/getmyrooms", isAuthenticated, isAuthorized("Owner"), getMyRooms);
router.put("/update/:id", isAuthenticated, isAuthorized("Owner"), updateRoom);
router.delete("/delete/:id", isAuthenticated, isAuthorized("Owner"), deleteRoom);
router.get("/:id", getSingleRoom); // hamesha sabse last me

export default router;