
const express = require("express");
const router = express.Router();

const {
  getMembers,
  createMember,
  updateMember,
  deleteMember
} = require("../controllers/memberController");

const { protect } = require("../middleware/authMiddleware");

// Every member API now requires a valid JWT.
router.use(protect);

router.get("/", getMembers);
router.post("/", createMember);
router.put("/:id", updateMember);
router.delete("/:id", deleteMember);

module.exports = router;
