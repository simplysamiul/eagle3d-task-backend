import express, { Request, Response } from "express";
import { signToken } from "../utils/jwt";

const router = express.Router();

// Demo credentials
const DEMO_EMAIL = process.env.DEMO_EMAIL || "admin@eagle3dstreaming.com";
const DEMO_PASSWORD = process.env.DEMO_PASSWORD || "eagle3dstreaming";

// Login route
router.post("/login", (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Create JWT token
  const token = signToken({ email, role: "demo" });

  // Send response
  res.json({ message: "Logged in successfully", email, token });
});


export default router;
