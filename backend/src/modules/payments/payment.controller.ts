import type { Request, Response } from "express";
import path from "path";
import fs from "fs";
import PaymentService from "./payment.service";
import { ApiError } from "../../utils/responseHandler";

export class PaymentController {
  public async membershipStatus(req: Request, res: Response) {
    const userId = (req as any).user?.id || req.params.userId || req.body.userId;
    if (!userId) throw ApiError.unauthorized("Missing user id");
    const result = await PaymentService.getMembershipStatus(userId);
    res.status(result.status_code).json(result);
  }

  public async checkout(req: Request, res: Response) {
    const userId = (req as any).user?.id || req.body.userId;
    if (!userId) throw ApiError.unauthorized("Missing user id");

    // Handle uploaded slip via express-fileupload (req.files.slip)
    let slipPath: string | undefined;
    const files = (req as any).files;
    if (files && files.slip) {
      const slipFile = files.slip;
      // slipFile may be an array or single file
      const fileObj = Array.isArray(slipFile) ? slipFile[0] : slipFile;

      const userDir = path.join(process.cwd(), "uploads", "payment-slips", String(userId));
      if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });

      const filename = `${Date.now()}-${fileObj.name}`;
      const dest = path.join(userDir, filename);
      // fileObj.mv is provided by express-fileupload
      await new Promise((resolve, reject) => {
        fileObj.mv(dest, (err: any) => {
          if (err) return reject(err);
          resolve(undefined);
        });
      });
      slipPath = dest;
    }

    const { service, amount } = req.body;

    const result = await PaymentService.checkout(userId, { service, amount: amount ? Number(amount) : undefined, slipPath });
    res.status(result.status_code).json(result);
  }
}
export default new PaymentController();

