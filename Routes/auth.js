const express = require("express");
const router = express.Router();

router.post("/signin", async (req, res) => {
  console.log("hit");
  const { email, password } = req.body;
  console.log(req.body);


  return res.status(401).json({ message: "Invalid credentials" });
});

module.exports = router;
