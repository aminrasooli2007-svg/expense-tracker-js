
import prisma from "../config/prisma.js";
import { hashPassword } from "./password.service.js";

export const registerUser = async (userData) => {
  const { firstName, lastName, password } = userData;
  const email = userData.email.toLowerCase();

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.status = 409;
    throw error;
  }

  const hashedPassword = await hashPassword(password);

  try {
    return await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        createdAt: true,
      },
    });
  } catch (error) {
    if (error.code === "P2002") {
      const conflictError = new Error("Email is already registered");
      conflictError.status = 409;
      throw conflictError;
    }

    throw error;
  }
};
