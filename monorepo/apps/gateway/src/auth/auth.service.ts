import { Injectable } from '@nestjs/common';
import { authService } from '@petrosapp/common';
import { User } from '@petrosapp/common';

@Injectable()
export class AuthService {
  async verifyToken(token: string): Promise<User | null> {
    return authService.verifyToken(token);
  }

  async extractUserFromRequest(req: any): Promise<User | null> {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.substring(7);
    return this.verifyToken(token);
  }
}
