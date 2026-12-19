const themes = {
    light: "Jasny",
    dark: "Ciemny",
    blue: "Niebieski",
};

function setTheme(req, res) {
    const { theme, returnTo } = req.body;

    if (themes[theme]) {
        res.cookie("theme", theme, { maxAge: 1000 * 60 * 60 * 24 * 365 });
    }

    const back = String(returnTo || "");
    res.redirect(back.startsWith("/") && !back.startsWith("//") ? back : "/");
}

module.exports = { themes, setTheme };
