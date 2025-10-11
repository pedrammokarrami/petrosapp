import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { ApolloGateway } from '@apollo/gateway';
import { startStandaloneServer } from '@apollo/server/standalone';
import express from 'express';
import { AppModule } from './app.module';
import { logger } from '@petrosapp/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable validation pipes
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  // Enable CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
    credentials: true,
  });

  // Create Apollo Gateway
  const gateway = new ApolloGateway({
    serviceList: [
      { name: 'identity', url: 'http://localhost:3001/graphql' },
      { name: 'aigameria', url: 'http://localhost:3002/graphql' },
      { name: 'drvetify', url: 'http://localhost:3003/graphql' },
      { name: 'adventurease', url: 'http://localhost:3004/graphql' },
      { name: 'wallet', url: 'http://localhost:3005/graphql' },
      { name: 'notifications', url: 'http://localhost:3006/graphql' },
      { name: 'media', url: 'http://localhost:3007/graphql' },
    ],
    introspection: process.env.NODE_ENV !== 'production',
    debug: process.env.NODE_ENV === 'development',
  });

  const server = new ApolloServer({
    gateway,
    introspection: process.env.NODE_ENV !== 'production',
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer: app.getHttpServer() }),
    ],
    context: async ({ req }) => {
      // Extract user from JWT token
      const token = req.headers.authorization?.replace('Bearer ', '');
      let user = null;
      
      if (token) {
        try {
          // In a real implementation, verify JWT with Keycloak
          // user = await authService.verifyToken(token);
        } catch (error) {
          logger.error({ error }, 'Failed to verify token');
        }
      }
      
      return {
        user,
        req,
      };
    },
  });

  await server.start();
  
  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async ({ req }) => {
        const token = req.headers.authorization?.replace('Bearer ', '');
        let user = null;
        
        if (token) {
          try {
            // Verify JWT with Keycloak
            // user = await authService.verifyToken(token);
          } catch (error) {
            logger.error({ error }, 'Failed to verify token');
          }
        }
        
        return { user, req };
      },
    })
  );

  // REST endpoints for file uploads and notifications
  app.use('/upload', (req, res, next) => {
    // Proxy to media service
    res.redirect(307, `http://localhost:3007/upload${req.url}`);
  });

  app.use('/notifications/test', (req, res, next) => {
    // Proxy to notifications service
    res.redirect(307, `http://localhost:3006/test${req.url}`);
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  
  logger.info(`🚀 Gateway running on: http://localhost:${port}/graphql`);
}

bootstrap().catch((error) => {
  logger.error({ error }, 'Failed to start gateway');
  process.exit(1);
});
