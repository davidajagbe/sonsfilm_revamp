import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import type { Request,Response } from "express";
import cors from "cors";
import {httpLogger} from "./utils/request-context.utils";
import {limiter} from "./middleware/http.middleware";
import notFoud from "./middleware/notFound";
import {errorMiddleware} from "./middleware/error";
import { env } from "./config/env.config";
import fileUpload from "express-fileupload";
import path from "path";
import Authrouter from "./modules/auth/auth.routes";
import userRouter from "./modules/user/user.route";
import paymentRouter from "./modules/payments/payment.routes";
export const createApp = () => {
  const app = express();
  app.use(helmet());
  app.use(cors({origin: [...env.CORS_ORIGIN.split(",")], credentials: true}));
  app.use(cookieParser());
  app.use(express.json({limit: "10mb"}));
  app.use(express.urlencoded({extended: true}));
  app.use(
    fileUpload({limits: {fileSize: 1024 * 1024 * 2}, useTempFiles: false})
  );
  app.use(httpLogger);
  app.use(limiter);
  
  app.get("/", (req: Request, res: Response) => {
    res.send("BOILER-PLATE SERVER");
  });
  const BASE_URL = "/api/v1";
  // Serve uploaded files (payment slips) publicly under /uploads
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
 
  app.get(`${BASE_URL}/health`, (req: Request, res: Response) => {
    res.status(200).send("Server is healthy");
  });

  app.use(BASE_URL + "/auth", Authrouter);
  app.use(BASE_URL + "/user", userRouter);
  app.use(BASE_URL, paymentRouter);
  
  app.use(notFoud);
  app.use(errorMiddleware);
  return app;
};
