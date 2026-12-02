import { logger } from '../services/logger.js';
import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';
import type { AuthenticatedRequest } from './auth.js';

// Used after verifyToken. Background notices and receipts do not consume the
// conversation history quota, and clients cannot choose their account key.
export const chatNotificationRateLimit = rateLimit({
  windowMs: 60_000,
  max: 60,
  keyGenerator: (req) => (req as AuthenticatedRequest).user!.email,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { code: 'CHAT_NOTIFICATION_LIMIT' } },
});
export const chatReadRateLimit = rateLimit({
  windowMs: 60_000,
  max: 60,
  keyGenerator: (req) => (req as AuthenticatedRequest).user!.email,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { code: 'CHAT_READ_LIMIT' } },
});

// Rate limiter for sending messages
export const messageRateLimit = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // at most 10 messages per minute
  message: {
    success: false,
    error: {
      message: 'Muitas mensagens enviadas. Tente novamente em 1 minuto.',
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    logger.warn(
      `Rate limit exceeded for IP: ${req.ip}, User: ${String(req.headers['x-user-email'])}`
    );
    res.status(429).json({
      success: false,
      error: {
        message: 'Muitas mensagens enviadas. Tente novamente em 1 minuto.',
      },
    });
  },
});

// Rate limiter for loading messages
export const loadMessagesRateLimit = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30, // at most 30 requests per minute
  message: {
    success: false,
    error: { message: 'Muitas requisições. Tente novamente em 1 minuto.' },
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    logger.warn(
      `Rate limit exceeded for loading - IP: ${req.ip}, User: ${String(req.headers['x-user-email'])}`
    );
    res.status(429).json({
      success: false,
      error: { message: 'Muitas requisições. Tente novamente em 1 minuto.' },
    });
  },
});

// Rate limiter for login/registration
export const googleChallengeRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { code: 'GOOGLE_CHALLENGE_LIMIT' } },
});

export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // at most 5 attempts per 15 minutes
  message: {
    success: false,
    error: {
      message: 'Muitas tentativas de login. Tente novamente em 15 minutos.',
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    logger.warn(`Rate limit exceeded for authentication - IP: ${req.ip}`);
    res.status(429).json({
      success: false,
      error: {
        message: 'Muitas tentativas de login. Tente novamente em 15 minutos.',
      },
    });
  },
});

// General API rate limiter
export const generalRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 600, // accommodate chat polling alongside normal navigation
  message: {
    success: false,
    error: { message: 'Muitas requisições. Tente novamente em 15 minutos.' },
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    logger.warn(`Rate limit geral excedido - IP: ${req.ip}, Path: ${req.path}`);
    res.status(429).json({
      success: false,
      error: { message: 'Muitas requisições. Tente novamente em 15 minutos.' },
    });
  },
});
