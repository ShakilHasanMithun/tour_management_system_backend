import AppError from "../../errorHelpers/AppError";
import { IAuthProvider, IUser } from "./user.interface";
import { User } from "./user.model";
import httpStatus from 'http-status-codes';
import bcryptjs from "bcryptjs";
import { envVars } from "../../config/env";

const createUser = async (payload: Partial<IUser>) => {
  const { email,password, ...rest } = payload;

  const isUserExist = await User.findOne({email});
  if(isUserExist){
    throw new AppError(httpStatus.BAD_REQUEST, "User already exist")
  }
  const hashedPassword = await bcryptjs.hash(password as string, Number(envVars.BCRYPT_SALT_ROUND)); // এখানে bcrypt salt একটা দিবে যদি এভাবে Number এর মধ্যে রাখা না হয়। আমারা directly salt number রাখব না। 

  const authProvider: IAuthProvider = {provider: "Credentials", providerId: email as string}

  const user = await User.create({
    email,
    password: hashedPassword,
    auths: [authProvider],
    ...rest,
  });
  return user;
};

const updateUser = async() => {

}

const getAllUser = async () => {
  const users = await User.find({});

  const totalUsers = await User.countDocuments();

  return {
    data: users,
    meta: {
      total: totalUsers,
    },
  };
};

export const userServices = {
  createUser,
  updateUser,
  getAllUser,
};
