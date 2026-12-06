
import { randomBytes, createHash } from "node:crypto";
import prisma from "../config/prisma.js";

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

const hashToken = (token) => {
  return createHash("sha256").update(token).digest("hex");
};

export const createSession = async (userId) => {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DURATION);

  await prisma.session.create({
    data: {
      tokenHash: hashToken(token),
      userId,
      expiresAt,
    },
  });

  return { token, expiresAt };
};

export const getSessionUser = async (token) => {
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true },
  });

  if (!session) return null;

  if (session.expiresAt <= new Date()) {
    await prisma.session.delete({
      where: { id: session.id },
    });

    return null;
  }

  const { password, ...safeUser } = session.user;

  return safeUser;
};

export const deleteSession = async (token) => {
  if (!token) return;

  await prisma.session.deleteMany({
    where: { tokenHash: hashToken(token) },
  });
};
