const dotenv = require("dotenv");
dotenv.config();

const http = require("http");
const app = require("./src/app");
const { connectDB } = require("./src/config/db");

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Bootstrap backend server
const startServer = async () => {
  try {
    // Attempt DB connection
    await connectDB();

    server.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║   💎 SOOVARNA FINE JEWELS - PRODUCTION REST API BACKEND       ║
║                                                                ║
║   🚀 Server Status    : RUNNING                                ║
║   🌐 Port             : ${PORT}                                   ║
║   🛡️  Environment     : ${process.env.NODE_ENV || "development"}                            ║
║   🔗 Local Health     : http://localhost:${PORT}/api/health         ║
║   📸 Cloudinary Vault : ${process.env.CLOUDINARY_CLOUD_NAME ? "Configured" : "Simulated/Fallback"}                      ║
║   💳 Payment Gateways : Stripe & Razorpay Enabled              ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error("❌ Fatal Error starting Soovarna Server:", error);
    process.exit(1);
  }
};

// Graceful shutdown handling
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(() => {
    console.log("Process terminated.");
  });
});

startServer();
