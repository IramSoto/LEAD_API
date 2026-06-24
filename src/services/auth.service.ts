import { prisma } from "../database/prisma";
import { AppError } from "../errors/AppError";
import { generateToken } from "../helpers/jwt.helper";
import { comparePassword, hashPassword } from "../helpers/password.helper";
import { LoginInput, RegisterInput } from "../schemas/auth.schema";

export const authService = {
  register: async (data: RegisterInput) => {
    const email = data.email.toLowerCase().trim();

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      throw new AppError("Email is already registered", 409);
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email,
        password: hashedPassword
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true
      }
    });

    return {
      message: "User registered successfully",
      data: user
    };
  },

  login: async (data: LoginInput) => {
    const email = data.email.toLowerCase().trim();

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await comparePassword(data.password, user.password);

    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

    const token = generateToken({
      sub: user.id,
      email: user.email
    });

    return {
      message: "Login successful",
      token,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      }
    };
  }
};
