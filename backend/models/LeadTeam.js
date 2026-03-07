const mongoose = require("mongoose");

const leadTeamSchema = new mongoose.Schema(
  {
    leadEmail: { type: String, required: true, index: true },
    memberEmail: { type: String, required: true, index: true }
  },
  { timestamps: true }
);

leadTeamSchema.index({ leadEmail: 1, memberEmail: 1 }, { unique: true });

module.exports = mongoose.model("LeadTeam", leadTeamSchema);
