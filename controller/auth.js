const User = require("../models/user.js");
const Reservation = require("../models/reservation.js");
const bcrypt = require("bcrypt");

let home = (req, res) => {
  res.render("home.ejs", { user: req.session.user, title: "Home Page" });
};
const showSignUpForm = (req, res) => {
  res.render("auth/sign-up.ejs", { title: "Sign Up" });
};
const signUp = async (req, res) => {
  const userInDatabase = await User.findOne({ username: req.body.username });

  if (userInDatabase) {
    return res
      .status(409)
      .render("error.ejs", {
        title: "Registration Failed",
        message: "Username already taken.",
      });
  }
  if (req.body.password !== req.body.confirmPassword) {
    return res
      .status(400)
      .render("error.ejs", {
        title: "Registration Failed",
        message: "Passwords do not match.",
      });
  }
  const hashedPassword = bcrypt.hashSync(req.body.password, 10);

  const user = await User.create({
    username: req.body.username,
    password: hashedPassword,
  });

  req.session.user = {
    _id: user._id,
    username: user.username,
    role: user.role,
  };
  await req.session.save(() => {
    res.redirect("/");
  });
};
const showSignInForm = (req, res) => {
  res.render("auth/sign-in.ejs", { title: "Sign In" });
};
const signIn = async (req, res) => {
  const userInDatabase = await User.findOne({ username: req.body.username });
  if (!userInDatabase) {
    return res
      .status(401)
      .render("error.ejs", {
        title: "Login Failed",
        message: "Incorrect username or password.",
      });
  }
  const validPassword = bcrypt.compareSync(
    req.body.password,
    userInDatabase.password,
  );
  if (!validPassword) {
    return res
      .status(401)
      .render("error.ejs", {
        title: "Login Failed",
        message: "Incorrect username or password.",
      });
  }

  req.session.user = {
    _id: userInDatabase._id,
    username: userInDatabase.username,
    role: userInDatabase.role,
  };

  await req.session.save(() => {
    res.redirect("/");
  });
};

const signOut = async (req, res) => {
  await req.session.destroy(() => {
    res.redirect("/");
  });
};
const showDashboard = async (req, res) => {
  const user = req.session.user;
  let reservations;

  if (user.role === "Customer") {
    reservations = await Reservation.find({ customer: user._id }).populate(
      "car",
    );
  } else if (user.role === "Employee" || user.role === "Admin") {
    reservations = await Reservation.find()
      .populate("car")
      .populate("customer", "username");
  } else {
    return res
      .status(403)
      .render("error.ejs", {
        title: "Access Denied",
        message: "You do not have permission to access this page.",
      });
  }

  res.render("dashboard.ejs", { title: "Dashboard", reservations });
};

module.exports = {
  home,
  showSignUpForm,
  signUp,
  showSignInForm,
  signIn,
  signOut,
  showDashboard,
};
