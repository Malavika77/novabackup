const mongoose = require("mongoose");

const testCaseSchema = new mongoose.Schema(
  {
    testId: { type: String, required: true }, // TC-01
    reqId: { type: String, required: true },
    title: { type: String, required: true },
    steps: { type: String },
    expected: { type: String },
    status: { type: String, default: "Untested" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("TestCase", testCaseSchema);