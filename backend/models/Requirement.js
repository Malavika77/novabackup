const mongoose = require("mongoose");

const requirementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, default: "Functional" },
    priority: { type: String, default: "Medium" },
    status: { type: String, default: "Pending" },
    description: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Requirement", requirementSchema);