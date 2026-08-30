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
// !update user controller
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const updateUser = catchAsync(async (req: Request, res: Response, next: NextFunction) =>{
  const userId = req.params.id;
  // const token = req.headers.authorization;
  // const verifiedToken = verifyToken(token as string, envVars.JWT_ACCESS_SECRET) as JwtPayload;
  const verifiedToken = req.user; // আমরা checkAuth এ এই টোকেন veryfy করছি। এখানে again না করার জন্য দুই লাইন কোড replace করে নিচের এক লাইন কোড লিখছি। 
  const payload = req.body;
  const user = await userServices.updateUser(userId as string, payload, verifiedToken);

    sendResponse(res,{
      success: true,
      statusCode: httpStatusCode.CREATED,
      message: "User Updated Successfully",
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
  updateUser,
  getAllUsers, 
};
