import {createApp} from "./app";
import {env} from "./config/env.config";
import logger from "./utils/logger";
import connectDB from "./config/connectDB";

const main = async () => {
  await connectDB();
  const app = createApp();
  app.listen(env.PORT, "0.0.0.0", () => {
    logger.info({port: env.PORT}, "server started");
  });
};

if (env.NODE_ENV !== "test") {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
process.stdin.resume();
