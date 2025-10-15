import {Router} from "express";
import AdminController from "./admin.controller";
import {isAuth} from "../../middleware/auth";
import { authorize } from "../../middleware/check-user-role";
import {validateBody, validateParams} from "../../middleware/validateSchema";
import {
  AdminAcceptUserRequestForCourseExtensionSchema,
  AdminRejectUserRequestForCourseExtensionSchema,
} from "./admin.schema";
import {AuthController} from "../auth/auth.controller";
import {apiLimiter} from "../../middleware/apiLimiter";
import { UserRolesEnum } from "../user/user.interface";
import { ParamsSchema } from "../../shared/interfaces/query.interface";

const router = Router();
const adminCtrl = new AdminController();
// const certificateCtrl = new CertificateController();
const AuthCtrl = new AuthController(); 
// router.post(
//   "/upload-certificate-template",
//   isAuth,
//   authorize(UserRolesEnum.ADMIN,UserRolesEnum.SUPERADMIN),
//   adminCtrl.uploadCertificateTemplate
// );

router.post(
  "/create-admin-account",
  apiLimiter,
  isAuth,
  authorize(UserRolesEnum.SUPERADMIN),
  adminCtrl.createAdminAccount
);

router.get(
  "/user-request-for-course-extension",
  apiLimiter,
  isAuth,
  authorize(UserRolesEnum.ADMIN,UserRolesEnum.SUPERADMIN),
  adminCtrl.getUserRequestForCourseExtension
);

router.post(
  "/accept-request-for-course-extension",
  apiLimiter,
  validateBody(AdminAcceptUserRequestForCourseExtensionSchema),
  isAuth,
  authorize(UserRolesEnum.ADMIN,UserRolesEnum.SUPERADMIN),
  adminCtrl.handleAcceptUserRequestForCourseExtension
);

router.patch(
  "/reject-request-for-course-extension",
  apiLimiter,
  validateBody(AdminRejectUserRequestForCourseExtensionSchema),
  isAuth,
  authorize(UserRolesEnum.ADMIN,UserRolesEnum.SUPERADMIN),
  adminCtrl.handleRejectUserRequestForCourseExtension
);

// router.post(
//   "/test-issue-certificate",
//   isAuth,
//   authorize(UserRolesEnum.ADMIN,UserRolesEnum.SUPERADMIN),
//   certificateCtrl.testIssueCertificate
// );

router.patch(
  "/users/:id/toggle-status",
  validateParams(ParamsSchema.idParams),
  apiLimiter,
  isAuth,
  authorize(UserRolesEnum.ADMIN,UserRolesEnum.SUPERADMIN),
  AuthCtrl.suspendUserAccount
);

export default router;
