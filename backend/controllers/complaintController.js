const Complaint = require("../models/Complaint");
const Student = require("../models/Student");

const getStudentForUser = async (user) => {
  return Student.findOne({
    email: user.email,
  });
};

const createComplaint = async (req, res) => {
	const student = await getStudentForUser(req.user);

	if (!student) {
		return res.status(404).json({
			message: "Student profile not found",
		});
	}

	const complaint = await Complaint.create({
		...req.body,
		studentId: student._id,
	});

	res.status(201).json(complaint);
};

const getComplaints = async (req, res) => {
	const complaints = await Complaint.find().populate(
		"studentId",
		"name studentId"
	);

	res.json(complaints);
};

const getMyComplaints = async (req, res) => {
	const student = await getStudentForUser(req.user);

	if (!student) {
		return res.status(404).json({
			message: "Student profile not found",
		});
	}

	const complaints = await Complaint.find({
		studentId: student._id,
	}).populate("studentId", "name studentId");

	res.json(complaints);
};

const updateComplaint = async (req, res) => {
	const complaint = await Complaint.findByIdAndUpdate(
		req.params.id,
		req.body,
		{
			new: true,
		}
	);

	res.json(complaint);
};

module.exports = {
	createComplaint,
	getComplaints,
	getMyComplaints,
	updateComplaint,
};
