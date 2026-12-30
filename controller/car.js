const Car = require("../models/car");

const index = async (req, res) => {
  const cars = await Car.find();
//   console.log(allCars);
  res.render("index.ejs", {title:"Cars", cars:cars});
};

const edit = async (req, res) => {
  const car = await Car.findById(req.params.id);
  res.render("edit.ejs", { car: car , title:"edit"});
};

const newCar =  (req, res) => {
  res.render("new.ejs", {title:"New"});
};
const create =  async (req, res) => {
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

const deleteCar = async (req,res) => {
    await Car.findByIdAndDelete(req.params.id);
    res.redirect("/cars");
}
module.exports = 
{
    index,
    edit,
    newCar,
    create,
    update,
    show,
    deleteCar,
}