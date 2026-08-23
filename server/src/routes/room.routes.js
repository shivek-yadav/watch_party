import express from "express";
import { createRoom,joinRoom,getRoom} from "../controllers/room.controller.js";

const router = express.Router();
// create room route
router.post("/", createRoom);
// join route

router.post("/join", joinRoom);
// get room
router.get("/:roomId", getRoom);
export default router;
