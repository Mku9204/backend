import { Response } from 'express';

interface JsonResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  pagination?: Record<string, unknown>;
}

export const success = <T = unknown>(
  res: Response,
  data: T,
  statusCode = 200,
  extras?: Omit<JsonResponse, 'success' | 'data'>,
) => res.status(statusCode).json({ success: true, data, ...extras });

export const created = <T = unknown>(res: Response, data: T) =>
  res.status(201).json({ success: true, data });

export const notFound = (res: Response, message: string = 'Resource not found') =>
  res.status(404).json({ success: false, message });

export const badRequest = (res: Response, message: string) =>
  res.status(400).json({ success: false, message });

export const error = (res: Response, message: string, statusCode = 500) =>
  res.status(statusCode).json({ success: false, message });
