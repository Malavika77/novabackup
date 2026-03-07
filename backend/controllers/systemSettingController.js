const SystemSetting = require("../models/SystemSetting");

const getSettings = async (_req, res) => {
  try {
    let settings = await SystemSetting.findOne();
    if (!settings) {
      settings = await SystemSetting.create({});
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateSettings = async (req, res) => {
  try {
    const updates = req.body;
    let settings = await SystemSetting.findOne();
    if (!settings) {
      settings = await SystemSetting.create(updates);
      return res.json(settings);
    }
    settings = await SystemSetting.findByIdAndUpdate(settings._id, updates, { new: true });
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSettings, updateSettings };
