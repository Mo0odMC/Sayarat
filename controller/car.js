const Car = require("../models/car");

const index = async (req, res) => {
  const cars = await Car.find();
  //   console.log(allCars);
  res.render("index.ejs", { title: "Cars", cars: cars });
};

const edit = async (req, res) => {
  const car = await Car.findById(req.params.id);
  res.render("edit.ejs", { car: car, title: "edit" });
};

const newCar = (req, res) => {
  res.render("new.ejs", { title: "New" });
};
const create = async (req, res) => {
  req.body.owner = req.session.user._id;
  await Car.create(req.body);
  res.redirect("/cars");
};
const update = async (req, res) => {
  await Car.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/cars/${req.params.id}`);
};
const show = async (req, res) => {
  const car = await Car.findById(req.params.id);
  res.render("show.ejs", { car: car });
};

const deleteCar = async (req, res) => {
  const car = await Car.findById(req.params.id);
  const user = req.session.user;

  if (!car) {
    return res
      .status(404)
      .render("error.ejs", {
        title: "Car Not Found",
        message: "The requested vehicle does not exist.",
      });
  }

  if (user.role !== "Admin" && !car.owner?.equals(user._id)) {
    return res
      .status(403)
      .render("error.ejs", {
        title: "Access Denied",
        message: "You can only delete your own listings.",
      });
  }

  await Car.findByIdAndDelete(req.params.id);
  res.redirect("/cars");
};
module.exports = { index, edit, newCar, create, update, show, deleteCar };
