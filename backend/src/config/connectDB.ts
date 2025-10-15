import mongoose from "mongoose";
import { env } from "./env.config";
import logger from "../utils/logger";

const connectDB = async () => {
  try {
    const uri: string = env.MONGODB_URI || "";

    // Add sensible timeouts and prefer IPv4 family to avoid some DNS/IPv6 resolver issues
    const connectOptions = {
      dbName: env.NODE_ENV === "development" ? "sonsfilm(local)" : "sonsfilm",
      // How long to try selecting a server before failing
      serverSelectionTimeoutMS: 5000,
      // How long to wait for initial connection
      connectTimeoutMS: 5000,
      // Prefer IPv4 (helps on some Windows / local DNS setups)
      family: 4,
      // Pool sizing (reasonable defaults)
      maxPoolSize: 10,
    } as const;

    await mongoose.connect(uri, connectOptions as any);
    logger.info("[DATABASE 📢]: DB connected to MONGODB 🚀🚀");
  } catch (error: any) {
    logger.error("MongoDB connection error:", error);

    // Provide a human-friendly hint when the SRV DNS lookup fails (ESERVFAIL)
    if (error?.message && /SRV|ESERVFAIL|ENOTFOUND|getaddrinfo/i.test(error.message)) {
      logger.error(
        "DNS/SRV lookup for your MongoDB Atlas host failed. Common fixes:\n" +
          " - Check that MONGODB_URI in your .env is correct and has `mongodb+srv://...`\n" +
          " - Ensure your machine/network can resolve SRV records (try: `nslookup -type=SRV _mongodb._tcp.<your-cluster-host>` )\n" +
          " - If your network blocks SRV lookups, try a direct connection string (replace `mongodb+srv://...` with `mongodb://host1,host2,...:27017/?replicaSet=...`)\n" +
          " - Try changing your system DNS to 8.8.8.8 or 1.1.1.1 temporarily and re-run the app"
      );
    }

    throw error;
  }
};

export default connectDB;