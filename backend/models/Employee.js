const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    passwordHash: { type: String },
    role: { type: String, default: "Employee" },
    department: { type: String },
    joiningDate: { type: Date },
    profilePic: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", EmployeeSchema);
