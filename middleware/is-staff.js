// Employees and admins

const isStaff = (req, res, next) => {
  if (
    req.session.user.role === "Employee" ||
    req.session.user.role === "Admin"
  ) {
    return next();
  }

  res.redirect("/dashboard");
};

module.exports = isStaff;