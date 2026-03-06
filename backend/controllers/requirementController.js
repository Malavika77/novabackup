const Requirement = require("../models/Requirement");

// CREATE
exports.createRequirement = async (req, res) => {
  try {
    const requirement = new Requirement(req.body);
    const saved = await requirement.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL
exports.getRequirements = async (req, res) => {
  try {
    const requirements = await Requirement.find().sort({ createdAt: -1 });
    res.status(200).json(requirements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
exports.updateRequirement = async (req, res) => {
  try {
    const updated = await Requirement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deleteRequirement = async (req, res) => {
  try {
    await Requirement.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Requirement deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};