import type {Request, Response} from "express";
import {AdminService} from "./admin.service";
import autoBind from "auto-bind";
import type { AdminInterface } from "./admin.interface";
import type { AdminQueryOptions } from "../../shared/interfaces/query.interface";
export class AdminController {
  private adminService = new AdminService();
  constructor() {
    autoBind(this);
  }
  // test: api to approve user request
  async handleAcceptUserRequestForCourseExtension(
    req: Request,
    res: Response
  ) {
    const {extensionDays, extensionId} = req.body;
    const result =
      await this.adminService.handleAcceptUserRequestForCourseExtension({
        extensionId,
        extensionDays,
      });

    res.status(result.status_code).json(result);
  }

  // test: api to reject user request
  async handleRejectUserRequestForCourseExtension(
    req: Request,
    res: Response
  ) {
    const {extensionId, courseTitle} = req.body;
    const result =
      await this.adminService.handleRejectUserRequestForCourseExtension(
        extensionId,
        courseTitle
      );

    res.status(result.status_code).json(result);
  }

  // test: api to get all user requests
  async getUserRequestForCourseExtension(req: Request, res: Response) {
    const query = req.query as AdminQueryOptions;
    const result = await this.adminService.getUsersRequestForCourseExtension(query);

    res.status(result.status_code).json(result);
  }

  async createAdminAccount(req: Request, res: Response) {
    const {firstName, lastName, email, password} = req.body as AdminInterface;
    const result = await this.adminService.createAdmin({
      firstName,
      lastName,
      email,
      password,
    });

    res.status(result.status_code).json(result);
  }
}

export default AdminController;
