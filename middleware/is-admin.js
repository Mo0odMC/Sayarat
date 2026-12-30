// Admins only
const isAdmin = (req, res, next) => {
  if (req.session.user.role === "Admin") {
    return next();
  }

  res.redirect("/dashboard");
};

module.exports = isAdmin;