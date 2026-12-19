const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const path = require("path");

const router = require("./routes/reservationRouter");
const { themes } = require("./controllers/themeController");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layouts/main");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "..", "public")));
app.use(cookieParser());

app.use(
    session({
        secret: "dev_secret",
        resave: false,
        saveUninitialized: false,
        cookie: { httpOnly: true },
    }),
);

app.use((req, res, next) => {
    res.locals.title = "Rezerwacje";
    res.locals.user = req.session.user || null;
    res.locals.themes = themes;
    res.locals.theme = themes[req.cookies.theme] ? req.cookies.theme : "light";
    res.locals.currentPath = req.originalUrl;
    res.locals.formatDate = (date) =>
        date.toLocaleString("pl-PL", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    next();
});

app.use("/", router);

module.exports = app;
