const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();

const authRoute = require("./route/authRoute");
const stockPostRoute = require("./route/stockpostRoute");
const paperRoute = require("./route/paperRouter");
const aiRoutes = require("./route/aiRoute");

const app = express();

console.log("CURRENT APP.JS LOADED");

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

app.use("/api/authRoute", authRoute);
app.use("/api/getData", stockPostRoute);
app.use("/api", paperRoute);
app.use("/api/ai", aiRoutes);

// Temporary testing route
app.get("/api/authRoute/test", (req, res) => {
  res.send("AUTH ROUTE PREFIX WORKING");
});

module.exports = app;
