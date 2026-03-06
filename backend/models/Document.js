const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  name: String,
  fileUrl: String,
  size: String,
  version: String,
  author: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Document", documentSchema);