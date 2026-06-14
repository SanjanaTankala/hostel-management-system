const express = require("express");

const router = express.Router();

const {
	createLeave,
	getLeaves,
	getMyLeaves,
	updateLeave,
} = require("../controllers/leaveController");

const {
	protect,
} = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.post(
	"/",
	protect,
	authorize("student"),
	createLeave
);

router.get(
	"/",
	protect,
	authorize("admin", "warden"),
	getLeaves
);

router.get(
	"/my",
	protect,
	authorize("student"),
	getMyLeaves
);

router.put(
	"/:id",
	protect,
	authorize("admin", "warden"),
	updateLeave
);

module.exports = router;
