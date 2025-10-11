import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { buildSubgraphSchema } from '@apollo/subgraph';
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
    origin: true,
    credentials: true,
  });

  // Build GraphQL schema
  const { schema } = buildSubgraphSchema({
    typeDefs: app.get('GRAPHQL_TYPE_DEFS'),
    resolvers: app.get('GRAPHQL_RESOLVERS'),
  });

  const server = new ApolloServer({
    schema,
    introspection: process.env.NODE_ENV !== 'production',
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer: app.getHttpServer() }),
    ],
    context: async ({ req }) => {
      // Extract user from X-User-Id header (set by gateway)
      const userId = req.headers['x-user-id'] as string;
      return {
        userId,
        user: userId ? { id: userId } : null,
      };
    },
  });

  await server.start();
  
  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async ({ req }) => {
        const userId = req.headers['x-user-id'] as string;
        return {
          userId,
          user: userId ? { id: userId } : null,
        };
      },
    })
  );

  const port = process.env.PORT || 3002;
  await app.listen(port);
  
  logger.info(`🎮 Aigameria Service running on: http://localhost:${port}/graphql`);
}

bootstrap().catch((error) => {
  logger.error({ error }, 'Failed to start Aigameria service');
  process.exit(1);
});
