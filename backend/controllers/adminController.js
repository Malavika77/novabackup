const User = require("../models/User");
const Document = require("../models/Document");
const Task = require("../models/Task");

const getAdminStats = async (_req, res) => {
  try {
    const [totalUsers, teamLeads, teamMembers, admins, totalDocuments, totalTasks] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "TEAM_LEAD" }),
      User.countDocuments({ role: "TEAM_MEMBER" }),
      User.countDocuments({ role: "ADMIN" }),
      Document.countDocuments(),
      Task.countDocuments()
    ]);

    const storageAgg = await Document.aggregate([
      { $group: { _id: null, totalBytes: { $sum: "$sizeBytes" } } }
    ]);

    const totalBytes = storageAgg?.[0]?.totalBytes || 0;

    res.json({
      users: { total: totalUsers, teamLeads, teamMembers, admins },
      documents: { total: totalDocuments, storageBytes: totalBytes },
      tasks: { total: totalTasks }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAdminStats };
