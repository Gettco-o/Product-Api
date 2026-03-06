import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const auth = req.header('authorization') || req.header('Authorization');
    if (!auth) {
      return res.status(401).json({ message: 'Authorization header missing' });
    }

    const [type, token] = auth.split(' ');
    if (type !== 'Bearer' || token !== 'my-sample-token') {
      return res.status(401).json({ message: 'Invalid token' });
    }

    next();
  }
}
