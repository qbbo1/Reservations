const { ObjectId } = require("mongodb");
const { getDB } = require("../data/connection");

function collection() {
    return getDB().collection("reservations");
}

function getReservations(resourceId) {
    return collection()
        .find({
            resourceId: new ObjectId(resourceId),
            end: { $gt: new Date() },
        })
        .toArray();
}

function findOverlap(resourceId, start, end) {
    return collection().findOne({
        resourceId: new ObjectId(resourceId),
        start: { $lt: end },
        end: { $gt: start },
    });
}

async function addReservation(reservation) {
    const overlap = await findOverlap(
        reservation.resourceId,
        reservation.start,
        reservation.end,
    );
    if (overlap) return overlap;

    await collection().insertOne(reservation);
    return null;
}

module.exports = { getReservations, addReservation };
