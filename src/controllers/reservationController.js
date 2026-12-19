const { ObjectId } = require("mongodb");
const resourceModel = require("../models/resourceModel");
const reservationModel = require("../models/reservationModel");

async function addReservation(req, res) {
    const { id } = req.params;
    const resource = ObjectId.isValid(id)
        ? await resourceModel.getResourceById(id)
        : null;
    if (!resource) return res.status(404).send("Nie znaleziono zasobu");

    const user = req.session.user;
    const form = {
        name: user ? user.username : String(req.body.name || "").trim(),
        email: String(req.body.email || "").trim(),
        start: String(req.body.start || ""),
        end: String(req.body.end || ""),
    };

    if (!user) {
        const maxAge = 1000 * 60 * 60 * 24 * 30;
        res.cookie("guestName", form.name, { maxAge });
        res.cookie("guestEmail", form.email, { maxAge });
    }

    const start = new Date(form.start);
    const end = new Date(form.end);
    const errors = [];

    if (!form.name) errors.push("Podaj imię i nazwisko");
    if (!user && !form.email) errors.push("Podaj e-mail");
    if (isNaN(start) || isNaN(end) || end <= start || start < new Date())
        errors.push("Podaj poprawny okres");

    if (errors.length === 0) {
        const overlap = await reservationModel.addReservation({
            resourceId: resource._id,
            userId: user ? user.id : null,
            name: form.name,
            email: form.email,
            start,
            end,
        });

        if (!overlap) return res.redirect(`/resources/${id}`);

        errors.push(
            `Termin jest zajęty (${res.locals.formatDate(overlap.start)} do ${res.locals.formatDate(overlap.end)})`,
        );
    }

    const reservations = await reservationModel.getReservations(id);
    res.status(400).render("pages/resourceDetails", {
        title: resource.name,
        resource,
        reservations,
        errors,
        form,
    });
}

module.exports = { addReservation };
