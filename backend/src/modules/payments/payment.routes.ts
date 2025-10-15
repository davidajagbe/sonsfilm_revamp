import { Router } from "express";
import PaymentController from "./payment.controller";
import path from "path";
import fs from "fs";
import isAuth from "../../middleware/auth";

const router = Router();
// const paymentCtrl = new PaymentController();
// Ensure base upload dir exists (per-user dirs are created in controller)
const uploadDir = path.join(process.cwd(), "uploads", "payment-slips");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Returns membership status for the authenticated user
router.route("/payment/membership-status")
    .get(
      isAuth, 
      PaymentController.membershipStatus
    );

// Checkout with optional slip upload (multipart/form-data handled by express-fileupload)
router.post("/payment/checkout", PaymentController.checkout);

export default router;
