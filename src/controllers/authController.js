const userModel = require("../models/userModel");

function showLogin(req, res) {
    res.render("pages/login", { layout: "layouts/auth", title: "Logowanie" });
}

async function login(req, res) {
    const username = String(req.body.username || "");
    const password = String(req.body.password || "");
    const user = await userModel.getUserByName(username);

    if (user && user.password === password) {
        req.session.regenerate(() => {
            req.session.user = {
                id: String(user._id),
                username: user.username,
            };
            res.redirect("/");
        });
    } else {
        res.render("pages/login", {
            layout: "layouts/auth",
            title: "Logowanie",
            error: "Błędne dane!",
        });
    }
}

function showRegister(req, res) {
    res.render("pages/register", {
        layout: "layouts/auth",
        title: "Rejestracja",
    });
}

async function register(req, res) {
    const username = String(req.body.username || "").trim();
    const password = String(req.body.password || "");
    let error = "";

    if (!username || !password) {
        error = "Podaj login i hasło.";
    } else if (await userModel.getUserByName(username)) {
        error = "Ten login jest już zajęty.";
    }

    if (error) {
        return res.render("pages/register", {
            layout: "layouts/auth",
            title: "Rejestracja",
            error,
        });
    }

    const result = await userModel.addUser({ username, password });
    req.session.regenerate(() => {
        req.session.user = { id: String(result.insertedId), username };
        res.redirect("/");
    });
}

function logout(req, res) {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.redirect("/");
    });
}

module.exports = { showLogin, login, showRegister, register, logout };
