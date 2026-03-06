const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  taskId: { type: String, required: true },
  title: { type: String, required: true },
  assignee: { type: String, default: "Unassigned" },
  priority: { type: String, enum: ["High", "Medium", "Low"], default: "Medium" },
  deadline: { type: String },
});

module.exports = mongoose.model("Task", taskSchema);