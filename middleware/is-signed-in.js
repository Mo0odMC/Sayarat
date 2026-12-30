const User = require("../models/user");

const isSignedIn = async (req, res, next) => {
  if (!req.session.user || !req.session.user._id) {
    return res.redirect("/auth/sign-in");
  }

  const user = await User.findById(req.session.user._id);

  if (!user) {
    return res.redirect("/auth/sign-in");
  }

  req.session.user.role = user.role;
  res.locals.user = req.session.user;

  next();
};

module.exports = isSignedIn;
