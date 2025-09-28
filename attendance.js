const express = require("express");
const User = require("./models/User");
const router = express.Router();

// Mark attendance
router.post("/mark", async (req, res) => {
  try {
    const { email } = req.body;
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    user.attendance += 1;
    await user.save();
    res.json({ msg: "Attendance marked", attendance: user.attendance });
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// Get attendance
router.get("/:email", async (req, res) => {
  try {
    let user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    res.json({ attendance: user.attendance });
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
