const { Router } = require("express");
const router = Router();

const profiles = {};

router.get("/:userId", (req, res) => {
  const profile = profiles[req.params.userId] || null;
  res.json({ profile });
});

router.put("/:userId", (req, res) => {
  const { resumeUrl, academics, personal } = req.body || {};
  profiles[req.params.userId] = {
    ...(profiles[req.params.userId] || {}),
    resumeUrl: resumeUrl || null,
    academics: academics || {},
    personal: personal || {}
  };
  res.json({ profile: profiles[req.params.userId] });
});

module.exports = router;


