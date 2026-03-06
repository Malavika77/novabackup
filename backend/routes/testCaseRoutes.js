const express = require("express");
const router = express.Router();
const controller = require("../controllers/testCaseController");

router.get("/", controller.getTestCases);
router.post("/", controller.createTestCase);

module.exports = router;