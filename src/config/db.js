const mongoose = require("mongoose");

let isConnected = false;

// Disable command buffering when DB is offline so queries fail immediately to fallback cache without 10s wait
mongoose.set("bufferCommands", false);

const connectDB = async () => {
  if (isConnected) {
    return;
  }

  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/soovarna_jewels";

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2000,
      connectTimeoutMS: 3000,
    });

    isConnected = true;
    console.log(`✨ [MongoDB] Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.warn(`⚠️ [MongoDB] Connection to ${mongoUri} not established (${error.message}).`);
    console.warn(`💡 [Notice] Running backend with resilient schema store mode. Start MongoDB anytime for persistent DB.`);
  }
};

const isDbReady = () => mongoose.connection.readyState === 1;

module.exports = { connectDB, getIsConnected: () => isConnected, isDbReady };
