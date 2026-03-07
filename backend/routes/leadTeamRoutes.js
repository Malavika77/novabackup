const express = require("express");
const router = express.Router();
const leadTeamController = require("../controllers/leadTeamController");

router.get("/members", leadTeamController.getMembers);
router.post("/", leadTeamController.addMember);
router.delete("/:id", leadTeamController.removeMember);

module.exports = router;
