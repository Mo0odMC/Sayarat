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
const isSignedIn = require("./middleware/is-signed-in");
const passUserToView = require("./middleware/pass-user-to-view");
const authCtrl = require("./controller/auth");
const carCtrl = require("./controller/car");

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
app.get("/index", isSignedIn, carCtrl.index);
app.get("/cars/:id/edit", isSignedIn, carCtrl.edit);
app.get("/cars/new", isSignedIn, carCtrl.newCar);
app.post("/cars", isSignedIn, carCtrl.create);
app.put("/cars/:id", isSignedIn, carCtrl.update);
app.get("/cars/:id", isSignedIn, carCtrl.show);

// ------------ SERVER LISTENING ------------- //
// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000";
//same as above
/* let port
if (process.env.PORT) {port = process.env.PORT} else {port = 3000} */

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});
