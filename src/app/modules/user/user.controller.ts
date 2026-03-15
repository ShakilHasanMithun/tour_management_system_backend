import { NextFunction, Request, Response } from "express";
import httpStatusCode from "http-status-codes";
import { userServices } from "./user.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const createUser = catchAsync(async (req: Request, res: Response, next: NextFunction) =>{

    const user = await userServices.createUser(req.body)
    sendResponse(res,{
      success: true,
      statusCode: httpStatusCode.CREATED,
      message: "User Created Successfully",
      data: user,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getAllUsers = catchAsync(async(req: Request, res: Response, next: NextFunction) => {

  const result = await userServices.getAllUser();
  sendResponse(res, {
    success: true,
    statusCode: httpStatusCode.OK,
    message: "All User Retrieved Successfully",
    data: result.data,
    meta: result.meta,
  })
})

export const UserControllers = {
  createUser,
  getAllUsers, 
};
