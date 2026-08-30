import { NextFunction, Request, Response } from "express";
import AppError from "../errorHelpers/AppError";
import httpStatus from 'http-status-codes';
import { verifyToken } from "../utils/jwt";
import { envVars } from "../config/env";
import { JwtPayload } from "jsonwebtoken";

// make hire order function for middlewares
export const checkAuth =
  (...authRoles: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken = req.headers.authorization;
      if (!accessToken) {
        throw new AppError(httpStatus.BAD_REQUEST, "No token Received");
      }
      const verifiedToken = verifyToken(accessToken,envVars.JWT_ACCESS_SECRET,) as JwtPayload;
      // const verifiedToken = jwt.verify(accessToken, "jwt_secret")// we set the secret in auth.service.ts file.
      if (!authRoles.includes(verifiedToken.role)) {
        throw new AppError(httpStatus.BAD_REQUEST,"You are not permitted to view this route!!!!",);
      }
      req.user = verifiedToken; // use it in userController
      next();
    } catch (error) {
      next(error);
    }
  };