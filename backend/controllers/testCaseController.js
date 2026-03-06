const TestCase = require("../models/TestCase");

const getTestCases = async (req, res) => {
  try {
    const testCases = await TestCase.find();
    res.json(testCases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTestCase = async (req, res) => {
  try {
    const newTest = new TestCase(req.body);
    const saved = await newTest.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTestCases,
  createTestCase,
};