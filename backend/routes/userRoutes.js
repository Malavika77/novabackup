const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { getTeamMemberCount, getUserProfile } = require("../controllers/userController");

router.get("/team-members/count", getTeamMemberCount);
router.get("/profile", getUserProfile);
router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);

module.exports = router;
