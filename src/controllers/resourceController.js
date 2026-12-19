const { ObjectId } = require("mongodb");
const resourceModel = require("../models/resourceModel");
const reservationModel = require("../models/reservationModel");

async function showResources(req, res) {
    const resources = await resourceModel.getAllResources();
    res.render("pages/index", { title: "Zasoby", resources });
}

async function showResource(req, res) {
    const { id } = req.params;
    const resource = ObjectId.isValid(id)
        ? await resourceModel.getResourceById(id)
        : null;
    if (!resource) return res.status(404).send("Nie znaleziono zasobu");

    const reservations = await reservationModel.getReservations(id);

    res.render("pages/resourceDetails", {
        title: resource.name,
        resource,
        reservations,
        errors: [],
        form: {
            name: req.cookies.guestName || "",
            email: req.cookies.guestEmail || "",
            start: "",
            end: "",
        },
    });
}

function showNewResource(req, res) {
    res.render("pages/newResource", { title: "Dodaj zasób" });
}

async function newResource(req, res) {
    const name = String(req.body.name || "").trim();
    const description = String(req.body.description || "").trim();

    if (!name) {
        return res.render("pages/newResource", {
            title: "Dodaj zasób",
            error: "Podaj nazwę zasobu.",
        });
    }

    const result = await resourceModel.addResource({ name, description });
    res.redirect(`/resources/${result.insertedId}`);
}

module.exports = { showResources, showResource, showNewResource, newResource };
