import express from "express";
import methodNotAllowed from "../../middleware/methodNotAllowed.js";
import  isAuth  from "../../middleware/auth.js";
import { UserController } from "./user.controller.js";
import { validateBody } from "../../middleware/validateSchema.js";
import { userSchema } from "./user.schema.js";

const userRouter = express.Router();
const userCtrl = new UserController();
userRouter
  .route("/me")
  .get(isAuth, userCtrl.getMe)
  .all(methodNotAllowed);

userRouter
  .route("/activate-account")
  .post(isAuth,userCtrl.activateAccount)//zod validation for token
  .all(methodNotAllowed);

userRouter
  .route("/:id")
  .get(isAuth, userCtrl.getUserById)
  .put(validateBody(userSchema.update),isAuth,userCtrl.update)
  .delete(isAuth, userCtrl.softDelete)
  .all(methodNotAllowed);

userRouter
  .route("/:id/hard-delete")
  .delete(
    isAuth,
    userCtrl.hardDelete
  )
  .all(methodNotAllowed);

userRouter 

  .route("/:id")
  .get(isAuth, userCtrl.getUserById)
  .all(methodNotAllowed);
export default userRouter;