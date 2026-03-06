const User = require("../models/User");

// ================= REGISTER USER =================
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const newUser = new User({ name, email, password, role });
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
  getUserProfile
};
