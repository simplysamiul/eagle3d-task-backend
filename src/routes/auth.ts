import express from "express";
import { signToken } from "../utils/jwt";
import { Request, Response } from "express";

const router = express.Router();

/*
 * Hard-coded demo credentials:
 * email: admin@eagle3dstreaming.com
 * password: eagle3dstreaming
 */

const DEMO_EMAIL = process.env.DEMO_EMAIL || "admin@eagle3dstreaming.com";
const DEMO_PASSWORD = process.env.DEMO_PASSWORD || "eagle3dstreaming";
const cookieName = process.env.COOKIE_NAME || "jid";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as "lax",
  maxAge: 1000 * 60 * 60 * 2 // 2 hours
};

router.post("/login", (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // payload can include user id or role
  const token = signToken({ email, role: "demo" });
  res.cookie(cookieName, token, cookieOptions);
  res.json({ message: "Logged in" });
});

router.post("/logout", (req: Request, res: Response) => {
  res.clearCookie(cookieName, { httpOnly: true, secure: process.env.NODE_ENV === "production" });
  res.json({ message: "Logged out" });
});

export default router;
