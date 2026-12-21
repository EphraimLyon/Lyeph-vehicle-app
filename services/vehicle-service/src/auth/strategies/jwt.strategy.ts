import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import * as jwksRsa from 'jwks-rsa';

interface KeycloakJwtPayload {
  sub: string;
  preferred_username?: string;
  email?: string;
  iss: string;
  aud: string | string[];
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    const jwksUri = process.env.KEYCLOAK_JWKS_URL;
    const issuer = process.env.KEYCLOAK_ISSUER;
    const audience = process.env.JWT_AUDIENCE;

    if (!jwksUri || !issuer || !audience) {
      throw new Error(
        'KEYCLOAK_JWKS_URL, KEYCLOAK_ISSUER and JWT_AUDIENCE are required',
      );
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKeyProvider: jwksRsa.passportJwtSecret({
        jwksUri,
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
      }),
      issuer,
      audience,
      algorithms: ['RS256'],
    });
  }

  validate(payload: KeycloakJwtPayload) {
    if (!payload.sub) {
      throw new Error('Invalid token: missing subject');
    }

    return {
      userId: payload.sub,
      username: payload.preferred_username,
      email: payload.email,
    };
  }
}
