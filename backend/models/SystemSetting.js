const mongoose = require("mongoose");

const systemSettingSchema = new mongoose.Schema(
  {
    maintenanceMode: { type: Boolean, default: false },
    allowSelfRegister: { type: Boolean, default: true },
    defaultRole: {
      type: String,
      enum: ["ADMIN", "TEAM_LEAD", "TEAM_MEMBER"],
      default: "TEAM_MEMBER"
    },
    maxStorageGb: { type: Number, default: 5 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("SystemSetting", systemSettingSchema);
