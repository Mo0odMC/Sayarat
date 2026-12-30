// --------------- IMPORTS ------------------- //
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");
const authCtrl = require("./controller/auth");
const carCtrl = require("./controller/car");
const userCtrl = require("./controller/user");

const isSignedIn = require("./middleware/is-signed-in");
const passUserToView = require("./middleware/pass-user-to-view");
const isStaff = require("./middleware/is-staff");
const isAdmin = require("./middleware/is-admin");
const isCustomer = require("./middleware/is-customer");

// ---------- MONGODB CONNECTION ------------- //
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`);
});

// -------------- MIDDLEWARE ----------------- //
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(express.static("public"));
app.use(morgan("dev"));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  }),
);
app.use(passUserToView);

// ---------------- ROUTES ------------------- //
app.get("/", authCtrl.home);
app.get("/auth/sign-up", authCtrl.showSignUpForm);
app.post("/auth/sign-up", authCtrl.signUp);
app.get("/auth/sign-in", authCtrl.showSignInForm);
app.post("/auth/sign-in", authCtrl.signIn);
app.delete("/auth/sign-out", authCtrl.signOut);
app.get("/dashboard", isSignedIn, authCtrl.showDashboard);

app.get("/cars", carCtrl.index);
app.get("/cars/new", isSignedIn, isStaff, carCtrl.newCar);
app.post("/cars", isSignedIn, isStaff, carCtrl.create);
app.get("/cars/:id", carCtrl.show);
app.get("/cars/:id/edit", isSignedIn, isStaff, carCtrl.edit);
app.put("/cars/:id", isSignedIn, isStaff, carCtrl.update);
app.delete("/cars/:id", isSignedIn, isStaff, carCtrl.deleteCar);
app.get("/users", isSignedIn, isAdmin, userCtrl.index);
app.put("/users/:id", isSignedIn, isAdmin, userCtrl.update);

// ---------------- 404 ERROR ---------------- //

app.get("/*splat", (req, res) => {
  res
    .status(404)
    .render("error.ejs", {
      title: "Page Not Found",
      message: "The requested page does not exist.",
    });
});

// ------------ SERVER LISTENING ------------- //
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});
