import express from "express";
import methodNotAllowed from "../../middleware/methodNotAllowed.js";
import { AuthController } from "./auth.controller.js";
import isAuth from "../../middleware/auth.js";
import { userSchema } from "../user/user.schema.js";
import { AuthSchemas } from "./auth.schema.js";
import { validateBody } from "../../middleware/validateSchema.js";

const Authrouter = express.Router();
const authCtrl = new AuthController();
Authrouter
  .route("/signup")
  .post(validateBody(userSchema.create), authCtrl.register)
  .all(methodNotAllowed);

Authrouter
  .route("/login")
  .post(validateBody(AuthSchemas.login), authCtrl.login)
  .all(methodNotAllowed);

Authrouter
  .route("/send-otp")
  .post(validateBody(AuthSchemas.sendOTP), authCtrl.sendOTP)
  .all(methodNotAllowed);

Authrouter
  .route("/verify-otp")
  .post(validateBody(AuthSchemas.verifyOTP), authCtrl.verifyOTP)
  .all(methodNotAllowed);

Authrouter
  .route("/forgot-password")
  .post(validateBody(AuthSchemas.forgotPassword), authCtrl.forgotPassword)
  .all(methodNotAllowed);

Authrouter
  .route("/reset-password")
  .post(validateBody(AuthSchemas.resetPassword), authCtrl.resetPassword)
  .all(methodNotAllowed);

Authrouter
  .route("/logout") 
  .post(isAuth, authCtrl.logout)
  .all(methodNotAllowed);

export default Authrouter;
