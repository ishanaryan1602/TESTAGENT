import type { RequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';
import { sendSuccess } from '../../shared/response';
import type { LoginInput, RegisterInput } from './auth.schemas';
import type { AuthService } from './auth.service';

export class AuthController {
  constructor(private readonly service: AuthService) {}

  register: RequestHandler = async (req, res) => {
    const input: RegisterInput = req.body;
    sendSuccess(res, await this.service.register(input), StatusCodes.CREATED);
  };

  login: RequestHandler = async (req, res) => {
    const input: LoginInput = req.body;
    sendSuccess(res, await this.service.login(input));
  };

  me: RequestHandler = async (_req, res) => {
    sendSuccess(res, await this.service.getProfile(res.locals.userId));
  };
}
