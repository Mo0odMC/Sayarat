const User = require("../models/user");

const index = async (req, res) => {
  const users = await User.find().select("username role");

  res.render("users.ejs", { title: "Manage Users", users });
};

const update = async (req, res) => {
  const roles = ["Customer", "Employee", "Admin"];

  if (!roles.includes(req.body.role)) {
    return res.status(400).send("Invalid role.");
  }

  if (req.params.id === String(req.session.user._id)) {
    return res.status(403).send("You cannot change your own role.");
  }

  await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    { runValidators: true },
  );

  res.redirect("/users");
};

module.exports = { index, update };
