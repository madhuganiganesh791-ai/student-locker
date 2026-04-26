const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const DB = path.join(__dirname, "users.json");

app.use(express.json({ limit: "25mb" }));
app.use(express.static(__dirname));

function readUsers() {
  if (!fs.existsSync(DB)) fs.writeFileSync(DB, "[]");
  return JSON.parse(fs.readFileSync(DB, "utf8"));
}

function saveUsers(users) {
  fs.writeFileSync(DB, JSON.stringify(users, null, 2));
}

app.post("/signup", (req, res) => {
  const { name, email, pin } = req.body;
  const users = readUsers();

  if (!name || !email || !pin) {
    return res.json({ success: false, message: "Fill all fields" });
  }

  if (pin.length !== 4) {
    return res.json({ success: false, message: "PIN must be 4 digits" });
  }

  const cleanEmail = email.trim().toLowerCase();

  if (users.find(u => u.email === cleanEmail)) {
    return res.json({ success: false, message: "User already exists" });
  }

  users.push({
    name,
    email: cleanEmail,
    pin,
    about: {},
    projects: [],
    certificates: [],
    socials: []
  });

  saveUsers(users);
  res.json({ success: true, message: "Account created successfully" });
});

app.post("/login", (req, res) => {
  const { email, pin } = req.body;
  const users = readUsers();

  const user = users.find(
    u => u.email === email.trim().toLowerCase() && u.pin === pin
  );

  if (!user) {
    return res.json({ success: false, message: "Wrong email or PIN" });
  }

  res.json({ success: true, user });
});

app.get("/user/:email", (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.email === req.params.email.toLowerCase());

  if (!user) return res.json({ success: false });

  res.json({ success: true, user });
});

app.post("/save/:email", (req, res) => {
  const users = readUsers();
  const index = users.findIndex(u => u.email === req.params.email.toLowerCase());

  if (index === -1) return res.json({ success: false });

  users[index] = req.body;
  saveUsers(users);

  res.json({ success: true });
});

app.listen(3000, () => {
  console.log("Server running: http://localhost:3000");
});