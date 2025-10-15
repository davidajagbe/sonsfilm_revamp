import type { Request, Response } from "express";
import  UserService from "./user.service";
import type { AuthenticatedUser } from "./user.interface";
import autoBind from "auto-bind";
import { AuthService } from "../auth/auth.service";

export class UserController {
    private userService = new UserService();
    private authService = new AuthService();
    constructor() {
      autoBind(this);
    }
    public async getMe(req: Request, res: Response) {
        const user = req.user as AuthenticatedUser;
        const result = await this.userService.getMe(user.userId);
        res.status(result.status_code).json(result);
    }

    public async getUserById(req: Request, res: Response) {
        const { id } = req.params as {id:string};
        const result = await this.userService.findUserById(id);
        res.status(result.status_code).json(result);
    }
    public async update(req: Request, res: Response) {
		const { id } = req.params as { id: string };
		const dto = req.body;
		const user = req.user as AuthenticatedUser;
		const result = await this.userService.update(id, dto, user);
		res.status(result.status_code).json(result);
	}
    async activateAccount(req: Request, res: Response): Promise<void> {
        const { token } = req.body;
        const result = await this.userService.activateAccount(token as string);
        res.status(200).json(result);
    }
    
    public async softDelete(req: Request, res: Response) {
		const { id } = req.params as { id: string };
		const result = await this.userService.softDeleteUser(id);
		res.status(result.status_code).json(result);
	}
    public async hardDelete(req: Request, res: Response) {
		const { id } = req.params as { id: string };
		const result = await this.userService.hardDelete(id);
		res.status(result.status_code).json(result);
	}
    // public async getUserFilledForms(req: Request, res: Response): Promise<void> {
    //     const userId = req.user?.userId as AuthenticatedUser["userId"];
    //     const result = await this.userService.fetchUserFilledForms(userId);
    //     res.status(result.status_code).json(result);
    // }
}