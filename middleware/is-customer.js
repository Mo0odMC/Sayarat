	// Customers only
    const isCustomer = (req, res, next) => {
  if (req.session.user.role === "Customer") {
    return next();
  }

  res.redirect("/dashboard");
};

module.exports = isCustomer;