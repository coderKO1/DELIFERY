import type { Request, Response } from "express";
import { signToken } from "../utils/jwt.js";
import { loginWithGoogle, registerUser, validatePassword } from "../services/auth.service.js";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const user = await registerUser(name, email, password);
    const token = signToken({ userId: user.id, role: user.role });
    return res.status(201).json({ user, token });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await validatePassword(email, password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ userId: user.id, role: user.role });
  return res.json({ user, token });
};

export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { idToken } = req.body;
    const user = await loginWithGoogle(idToken);
    const token = signToken({ userId: user.id, role: user.role });
    return res.json({ user, token });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};
