const express = require("express");

const router = express.Router();

const {
  addRoom,
  getRooms,
  getRoom,
  updateRoom,
  deleteRoom,
} = require(
  "../controllers/roomController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);
const authorize = require(
  "../middleware/roleMiddleware"
);

router.post(
  "/",
  protect,
  authorize("admin"),
  addRoom
);

router.get(
  "/",
  protect,
  authorize("admin", "warden"),
  getRooms
);

router.get(
  "/:id",
  protect,
  authorize("admin", "warden"),
  getRoom
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateRoom
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteRoom
);

module.exports = router;