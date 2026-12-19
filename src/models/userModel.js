const { getDB } = require("../data/connection");

function collection() {
    return getDB().collection("users");
}

function getUserByName(username) {
    return collection().findOne({ username });
}

function addUser(user) {
    return collection().insertOne(user);
}

module.exports = { getUserByName, addUser };
