const mongoose = require("mongoose");

async function connectMongo() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI not set; using in-memory arrays");
    return;
  }
  await mongoose.connect(uri, { dbName: uri.split("/").pop() });
  console.log("MongoDB connected");
}

module.exports = { connectMongo };


