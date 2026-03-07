const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { getTeamMemberCount, getUserProfile, getTeamMembers, listUsers, updateUser, deleteUser } = require("../controllers/userController");

router.get("/team-members/count", getTeamMemberCount);
router.get("/team-members", getTeamMembers);
router.get("/profile", getUserProfile);
router.get("/", listUsers);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);

module.exports = router;
