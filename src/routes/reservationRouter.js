const express = require("express");
const router = express.Router();

const {
    showLogin,
    login,
    showRegister,
    register,
    logout,
} = require("../controllers/authController");
const {
    showResources,
    showResource,
    showNewResource,
    newResource,
} = require("../controllers/resourceController");
const { addReservation } = require("../controllers/reservationController");
const { setTheme } = require("../controllers/themeController");

function requireLogin(req, res, next) {
    if (!req.session.user) return res.redirect("/login");
    next();
}

router.get("/", showResources);
router.get("/about", (req, res) =>
    res.render("pages/about", { title: "O serwisie" }),
);

router.get("/login", showLogin);
router.post("/login", login);
router.get("/register", showRegister);
router.post("/register", register);
router.post("/logout", logout);

router.get("/resources/new", requireLogin, showNewResource);
router.post("/resources/new", requireLogin, newResource);
router.get("/resources/:id", showResource);
router.post("/resources/:id/reservations", addReservation);

router.post("/theme", setTheme);

module.exports = router;
