const Leave = require("../models/Leave");
const Student = require("../models/Student");

const getStudentForUser = async (user) => {
	return Student.findOne({
		email: user.email,
	});
};

const createLeave = async (req, res) => {
	const student = await getStudentForUser(req.user);

	if (!student) {
		return res.status(404).json({
			message: "Student profile not found",
		});
	}

	const leave = await Leave.create({
		...req.body,
		studentId: student._id,
	});

	res.status(201).json(leave);
};

const getLeaves = async (req, res) => {
	const leaves = await Leave.find().populate(
		"studentId",
		"name studentId"
	);

	res.json(leaves);
};

const getMyLeaves = async (req, res) => {
	const student = await getStudentForUser(req.user);

	if (!student) {
		return res.status(404).json({
			message: "Student profile not found",
		});
	}

	const leaves = await Leave.find({
		studentId: student._id,
	}).populate("studentId", "name studentId");

	res.json(leaves);
};

const updateLeave = async (req, res) => {
	const leave = await Leave.findByIdAndUpdate(
		req.params.id,
		req.body,
		{
			new: true,
		}
	);

	res.json(leave);
};

module.exports = {
	createLeave,
	getLeaves,
	getMyLeaves,
	updateLeave,
};
