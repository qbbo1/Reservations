const { ObjectId } = require("mongodb");
const { getDB } = require("../data/connection");

function collection() {
    return getDB().collection("resources");
}

function getAllResources() {
    return collection().find().toArray();
}

function getResourceById(id) {
    return collection().findOne({ _id: new ObjectId(id) });
}

function addResource(resource) {
    return collection().insertOne(resource);
}

module.exports = { getAllResources, getResourceById, addResource };
