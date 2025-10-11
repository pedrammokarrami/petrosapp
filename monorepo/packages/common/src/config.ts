import { z } from 'zod';
import { env } from './env';

const configSchema = z.object({
  service: {
    name: z.string().default(env.SERVICE_NAME),
    port: z.number().default(env.PORT),
    env: z.enum(['development', 'production', 'test']).default(env.NODE_ENV),
  },
  database: {
    url: z.string().url(),
    host: z.string(),
    port: z.number(),
    user: z.string(),
    password: z.string(),
    name: z.string(),
  },
  redis: {
    url: z.string().url(),
    host: z.string(),
    port: z.number(),
    password: z.string().optional(),
  },
  kafka: {
    brokers: z.array(z.string()),
    clientId: z.string(),
    groupId: z.string().optional(),
  },
  keycloak: {
    url: z.string().url(),
    realm: z.string(),
    clientId: z.string(),
    clientSecret: z.string(),
    publicKey: z.string().optional(),
  },
  s3: {
    endpoint: z.string(),
    accessKey: z.string(),
    secretKey: z.string(),
    bucket: z.string(),
    region: z.string(),
  },
  logging: {
    level: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']),
  },
});

export type Config = z.infer<typeof configSchema>;

export function createConfig(): Config {
  const config = {
    service: {
      name: env.SERVICE_NAME,
      port: env.PORT,
      env: env.NODE_ENV,
    },
    database: {
      url: env.POSTGRES_URL,
      host: env.POSTGRES_HOST,
      port: env.POSTGRES_PORT,
      user: env.POSTGRES_USER,
      password: env.POSTGRES_PASSWORD,
      name: env.POSTGRES_DB,
    },
    redis: {
      url: env.REDIS_URL,
      host: env.REDIS_HOST,
      port: env.REDIS_PORT,
      password: env.REDIS_PASSWORD,
    },
    kafka: {
      brokers: env.KAFKA_BROKERS.split(','),
      clientId: env.KAFKA_CLIENT_ID,
      groupId: env.KAFKA_GROUP_ID,
    },
    keycloak: {
      url: env.KEYCLOAK_URL,
      realm: env.KEYCLOAK_REALM,
      clientId: env.KEYCLOAK_CLIENT_ID,
      clientSecret: env.KEYCLOAK_CLIENT_SECRET,
      publicKey: env.KEYCLOAK_PUBLIC_KEY,
    },
    s3: {
      endpoint: env.S3_ENDPOINT,
      accessKey: env.S3_ACCESS_KEY,
      secretKey: env.S3_SECRET_KEY,
      bucket: env.S3_BUCKET,
      region: env.S3_REGION,
    },
    logging: {
      level: env.LOG_LEVEL,
    },
  };

  return configSchema.parse(config);
}

export const config = createConfig();
