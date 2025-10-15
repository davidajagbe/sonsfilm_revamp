import type { UploadedFile } from "express-fileupload";

export interface PaymentInterface{
  service:string;
  slipUrl:string | undefined;
  slipPath?:string | undefined;
  amount:number;
}
export interface RequestWithSlip extends Request {
  files?: {
    slip?: UploadedFile;
  };
}
