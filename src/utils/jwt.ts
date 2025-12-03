import jwt, { SignOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

// Expires in seconds (2 hours)
const jwtOptions: SignOptions = {
  expiresIn: 2 * 60 * 60, // 2 hours
};

export function signToken(payload: Record<string, any>) {
  return jwt.sign(payload, JWT_SECRET, jwtOptions);
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as any;
  } catch (err) {
    return null;
  }
}
