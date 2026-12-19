const { MongoClient } = require("mongodb");
const MONGO_URI = "mongodb://127.0.0.1:27017";

const client = new MongoClient(MONGO_URI);
let database;

async function connectDB() {
    await client.connect();
    database = client.db("reservations");
}

function getDB() {
    if (!database) throw new Error("Błąd połączenia z BD");
    return database;
}

module.exports = { connectDB, getDB };
