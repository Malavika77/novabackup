const express = require("express");
const router = express.Router();
const controller = require("../controllers/requirementController");

router.get("/", controller.getRequirements);
router.post("/", controller.createRequirement);
router.put("/:id", controller.updateRequirement);
router.delete("/:id", controller.deleteRequirement);

module.exports = router;