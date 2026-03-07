const LeadTeam = require("../models/LeadTeam");
const User = require("../models/User");

// ADD team member to a lead
exports.addMember = async (req, res) => {
  try {
    const { leadEmail, memberEmail } = req.body;

    if (!leadEmail || !memberEmail) {
      return res.status(400).json({ message: "leadEmail and memberEmail are required" });
    }

    const lead = await User.findOne({ email: leadEmail, role: "TEAM_LEAD" });
    if (!lead) {
      return res.status(404).json({ message: "Team lead not found" });
    }

    const member = await User.findOne({ email: memberEmail, role: "TEAM_MEMBER" }).select("name email role");
    if (!member) {
      return res.status(404).json({ message: "Team member not found" });
    }

    const existing = await LeadTeam.findOne({ leadEmail, memberEmail });
    if (existing) {
      return res.status(200).json({ message: "Member already added", teamMember: member, link: existing });
    }

    const link = await LeadTeam.create({ leadEmail, memberEmail });
    res.status(201).json({ teamMember: member, link });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// LIST members for a lead
exports.getMembers = async (req, res) => {
  try {
    const { leadEmail } = req.query;
    if (!leadEmail) {
      return res.status(400).json({ message: "leadEmail is required" });
    }

    const links = await LeadTeam.find({ leadEmail }).select("memberEmail");
    const memberEmails = links.map((l) => l.memberEmail);

    if (memberEmails.length === 0) {
      return res.json({ members: [] });
    }

    const linkByEmail = new Map(links.map((l) => [l.memberEmail, l._id.toString()]));

    const members = await User.find({ email: { $in: memberEmails }, role: "TEAM_MEMBER" })
      .select("name email role")
      .sort({ name: 1 });

    const enriched = members.map((m) => ({
      _id: m._id,
      name: m.name,
      email: m.email,
      role: m.role,
      linkId: linkByEmail.get(m.email)
    }));

    res.json({ members: enriched });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// REMOVE member from a lead
exports.removeMember = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await LeadTeam.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Link not found" });
    }
    res.json({ message: "Member removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
