const User = require("../models/User");

// ================= REGISTER USER =================
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, status } = req.body;

    const newUser = new User({ name, email, password, role, status });
    const savedUser = await newUser.save();

    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= LOGIN USER =================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= TEAM MEMBER COUNT =================
const getTeamMemberCount = async (req, res) => {
  try {
    const count = await User.countDocuments({ role: "TEAM_MEMBER" });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= LIST USERS =================
const listUsers = async (_req, res) => {
  try {
    const users = await User.find().select("name email role status").sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= UPDATE USER =================
const updateUser = async (req, res) => {
  try {
    const { role, status, name } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { ...(role && { role }), ...(status && { status }), ...(name && { name }) },
      { new: true }
    ).select("name email role status");

    if (!updated) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= DELETE USER =================
const deleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= LIST TEAM MEMBERS =================
const getTeamMembers = async (req, res) => {
  try {
    const members = await User.find({ role: "TEAM_MEMBER" })
      .select("name email role")
      .sort({ name: 1 });
    res.json({ members });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET USER PROFILE BY EMAIL =================
const getUserProfile = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email }).select("name email role");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= EXPORT =================
module.exports = {
  registerUser,
  loginUser,
  getTeamMemberCount,
  getUserProfile,
  getTeamMembers,
  listUsers,
  updateUser,
  deleteUser
};
