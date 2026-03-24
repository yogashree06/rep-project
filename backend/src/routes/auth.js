const { Router } = require("express");
const router = Router();

const users = [];

router.post("/register", (req, res) => {
  const { email, password, name } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: "Email and password required" });
  if (users.find(u => u.email === email)) return res.status(409).json({ message: "User exists" });
  const user = { id: String(users.length + 1), email, password, name: name || "" };
  users.push(user);
  res.status(201).json({ id: user.id, email: user.email, name: user.name });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  res.json({ token: "dev-token", user: { id: user.id, email: user.email, name: user.name } });
});

module.exports = router;


