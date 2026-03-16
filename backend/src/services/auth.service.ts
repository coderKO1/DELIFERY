import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import { prisma } from "../config/prisma.js";
import { env } from "../config/env.js";

const googleClient = env.GOOGLE_CLIENT_ID ? new OAuth2Client(env.GOOGLE_CLIENT_ID) : null;

export const registerUser = async (name: string, email: string, password: string) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error("Email already in use");

  const passwordHash = await bcrypt.hash(password, 10);
  return prisma.user.create({
    data: { name, email, passwordHash }
  });
};

export const validatePassword = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user?.passwordHash) return null;

  const isValid = await bcrypt.compare(password, user.passwordHash);
  return isValid ? user : null;
};

export const loginWithGoogle = async (idToken: string) => {
  if (!googleClient || !env.GOOGLE_CLIENT_ID) throw new Error("Google login is not configured");

  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: env.GOOGLE_CLIENT_ID
  });

  const payload = ticket.getPayload();
  if (!payload?.email) throw new Error("Google account has no email");

  const existing = await prisma.user.findUnique({ where: { email: payload.email } });
  if (existing) return existing;

  return prisma.user.create({
    data: {
      email: payload.email,
      name: payload.name ?? "Google User",
      googleId: payload.sub
    }
  });
};
