
const express = require("express");
const router = express.Router();
const Employee = require("../models/employee");
const multer = require("multer");
const bcrypt = require("bcrypt");
const path = require("path");

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) =>
    cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// GET all employees
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST create employee
router.post("/", upload.single("profilePic"), async (req, res) => {
  try {
    const {
      fullName,
      email,
      username,
      password,
      role,
      department,
      joiningDate,
    } = req.body;

    let passwordHash = password ? await bcrypt.hash(password, 10) : null;

    const employee = new Employee({
      fullName,
      email,
      username,
      passwordHash,
      role,
      department,
      joiningDate: joiningDate ? new Date(joiningDate) : null,
      profilePic: req.file ? `/uploads/${req.file.filename}` : null,
    });

    await employee.save();
    res.json(employee);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

// PUT update employee
router.put("/:id", upload.single("profilePic"), async (req, res) => {
  try {
    const { id } = req.params;
    const {
      fullName,
      email,
      username,
      role,
      department,
      joiningDate,
      status,
    } = req.body;

    const updateData = {
      fullName,
      email,
      username,
      role,
      department,
      joiningDate: joiningDate ? new Date(joiningDate) : null,
      status,
    };

    if (req.file) {
      updateData.profilePic = `/uploads/${req.file.filename}`;
    }

    const employee = await Employee.findByIdAndUpdate(id, updateData, { new: true });
    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }
    res.json(employee);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE employee
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByIdAndDelete(id);
    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }
    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
