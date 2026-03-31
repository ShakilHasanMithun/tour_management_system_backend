import z from "zod";
import { IsActive, Role } from "./user.interface";

    export const createUserZodSchema = z.object({
      name: z
        .string()
        .min(2, { message: "Name too short, It must be two character long" })
        .max(50, { message: "Name too long" }),
      email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: "Invalid email format" }),
      password: z
        .string()
        .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
          message:
            "Password must be at least 8 chars, include uppercase, lowercase, number, and special character",
        })
        .optional(),
      phone: z
        .string()
        .regex(/^(?:\+8801[3-9]\d{8}|01[3-9]\d{8})$/, {
          message: "Invalid Bangladeshi phone number format",
        })
        .optional(),
      picture: z.string().optional(),
      address: z.string().optional(),
    });

    // Update user with zod schema

    export const updateUserZodSchema = z.object({
      name: z
        .string()
        .min(2, { message: "Name too short, It must be two character long" })
        .max(50, { message: "Name too long" }).optional(),
      email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: "Invalid email format" }),
      password: z
        .string()
        .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
          message:
            "Password must be at least 8 chars, include uppercase, lowercase, number, and special character",
        })
        .optional(),
      phone: z
        .string()
        .regex(/^(?:\+8801[3-9]\d{8}|01[3-9]\d{8})$/, {
          message: "Invalid Bangladeshi phone number format",
        })
        .optional(),
        role: z
          .enum(Object.values(Role)).optional(),
          IsActive: z
          .enum(Object.values(IsActive)).optional(),
          IsDeleted: z
          .boolean({message: "isDeleted must be true or false"}).optional(),
          IsVerified: z
          .boolean({message: "isVerified must be true or false"}).optional(),
      picture: z.string().optional(),
      address: z.string().optional(),
    });