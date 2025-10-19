import { Context, Next } from 'hono';
import jwt from 'jsonwebtoken';
import { OpenStatusApiError } from '../utils/errors.js';
import * as dotenv from 'dotenv';
import { getCookie, setCookie, deleteCookie } from 'hono/cookie'; 

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-key';

export interface JwtPayload {
  userId: number;
  email: string;
}

// Generate JWT token
export const generateToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
};

// Set auth cookie
export const setAuthCookie = (c: Context, token: string): void => {
  setCookie(c, 'auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 24 * 60 * 60, // 24 hours
    path: '/',
  });
};

// Clear auth cookie
export const clearAuthCookie = (c: Context): void => {
  deleteCookie(c, 'auth_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  });
};

// Authentication middleware
export const authMiddleware = async (c: Context, next: Next) => {
  const token = getCookie(c, 'auth_token'); // ✅ use getCookie

  if (!token) {
    throw new OpenStatusApiError('Unauthorized: No token provided', 401);
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    c.set('user', decoded); // store decoded user in context
    await next();
  } catch {
    throw new OpenStatusApiError('Unauthorized: Invalid token', 401);
  }
};
