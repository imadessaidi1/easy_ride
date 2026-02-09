import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

export function RequestIdMiddleware(req: Request, res: Response, next: NextFunction) {
  const headerName = process.env.REQUEST_ID_HEADER || 'X-Request-Id';
  const existing = req.header(headerName);
  const requestId = existing || randomUUID();
  req.headers[headerName.toLowerCase()] = requestId;
  res.setHeader(headerName, requestId);
  next();
}
