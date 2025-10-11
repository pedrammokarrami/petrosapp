import jwt from 'jsonwebtoken';
import jwksClient from 'jwks-client';
import { logger } from './logger';
import { env } from './env';

export interface JWTPayload {
  sub: string;
  email: string;
  preferred_username: string;
  realm_access?: {
    roles: string[];
  };
  resource_access?: {
    [key: string]: {
      roles: string[];
    };
  };
  iat: number;
  exp: number;
  iss: string;
  aud: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  roles: string[];
}

const client = jwksClient({
  jwksUri: `${env.KEYCLOAK_URL}/realms/${env.KEYCLOAK_REALM}/protocol/openid_connect/certs`,
  cache: true,
  cacheMaxAge: 600000, // 10 minutes
  rateLimit: true,
  jwksRequestsPerMinute: 10,
  jwksUri: `${env.KEYCLOAK_URL}/realms/${env.KEYCLOAK_REALM}/protocol/openid_connect/certs`,
});

function getKey(header: any, callback: any) {
  client.getSigningKey(header.kid, (err, key) => {
    if (err) {
      logger.error({ error: err }, 'Failed to get signing key');
      return callback(err);
    }
    
    const signingKey = key?.getPublicKey();
    callback(null, signingKey);
  });
}

export class AuthService {
  async verifyToken(token: string): Promise<User | null> {
    try {
      const payload = await new Promise<JWTPayload>((resolve, reject) => {
        jwt.verify(token, getKey, {
          algorithms: ['RS256'],
          issuer: `${env.KEYCLOAK_URL}/realms/${env.KEYCLOAK_REALM}`,
          audience: env.KEYCLOAK_CLIENT_ID,
        }, (err, decoded) => {
          if (err) {
            reject(err);
          } else {
            resolve(decoded as JWTPayload);
          }
        });
      });

      const roles = this.extractRoles(payload);
      
      return {
        id: payload.sub,
        email: payload.email,
        username: payload.preferred_username,
        roles,
      };
    } catch (error) {
      logger.error({ error }, 'Token verification failed');
      return null;
    }
  }

  private extractRoles(payload: JWTPayload): string[] {
    const roles: string[] = [];
    
    // Realm roles
    if (payload.realm_access?.roles) {
      roles.push(...payload.realm_access.roles);
    }
    
    // Client roles
    if (payload.resource_access) {
      Object.values(payload.resource_access).forEach(clientRoles => {
        if (clientRoles.roles) {
          roles.push(...clientRoles.roles);
        }
      });
    }
    
    return roles;
  }

  hasRole(user: User, requiredRole: string): boolean {
    return user.roles.includes(requiredRole);
  }

  hasAnyRole(user: User, requiredRoles: string[]): boolean {
    return requiredRoles.some(role => user.roles.includes(role));
  }

  hasAllRoles(user: User, requiredRoles: string[]): boolean {
    return requiredRoles.every(role => user.roles.includes(role));
  }
}

export const authService = new AuthService();

// GraphQL directive for role-based access control
export function createAuthDirective() {
  return {
    auth: {
      typeDefs: `
        directive @auth(role: String, roles: [String!]) on FIELD_DEFINITION | OBJECT
      `,
      transformer: (schema: any, directiveName: string) => {
        return {
          ...schema,
          _directives: {
            ...schema._directives,
            [directiveName]: {
              typeDefs: `
                directive @auth(role: String, roles: [String!]) on FIELD_DEFINITION | OBJECT
              `,
            },
          },
        };
      },
    },
  };
}
