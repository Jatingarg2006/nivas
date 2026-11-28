require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = process.env.ATLASDB_URL;

main().then(() => {
    console.log("database connected");
    initdb();
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initdb = async () => {
    try {
        for (let listing of initData.data) {
            const exists = await Listing.findOne({ title: listing.title });

            if (!exists) {
                await Listing.create(listing);
            }
        }

    console.log("data was initialized");
    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
}