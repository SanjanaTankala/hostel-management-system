const express = require("express");

const router = express.Router();

const {
	createComplaint,
	getComplaints,
	getMyComplaints,
	updateComplaint,
} = require("../controllers/complaintController");

const {
	protect,
} = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.post(
	"/",
	protect,
	authorize("student"),
	createComplaint
);

router.get(
	"/",
	protect,
	authorize("admin", "warden"),
	getComplaints
);

router.get(
	"/my",
	protect,
	authorize("student"),
	getMyComplaints
);

router.put(
	"/:id",
	protect,
	authorize("admin", "warden"),
	updateComplaint
);

module.exports = router;
