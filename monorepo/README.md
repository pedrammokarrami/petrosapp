# PetrosApp Monorepo - Production-Grade Microservices

A comprehensive microservices architecture built with NestJS, Apollo Federation, Kafka, and PostgreSQL. This monorepo contains three domain-specific applications (Aigameria, Drvetify, Adventurease) with shared infrastructure services.

## 🏗️ Architecture Overview

### Services
- **Gateway** - Apollo Federation Gateway with GraphQL API
- **Identity Service** - User management with Keycloak integration
- **Domain Services** - Aigameria, Drvetify, Adventurease (gaming, pet care, adventure)
- **Shared Services** - Wallet, Notifications, Media, Analytics Collector

### Infrastructure
- **Database** - PostgreSQL 16 per service (separate schemas)
- **Message Queue** - Kafka (Redpanda) for event-driven architecture
- **Cache** - Redis for caching and rate limiting
- **Storage** - MinIO (S3-compatible) for media files
- **Search** - OpenSearch for advanced search capabilities
- **Authentication** - Keycloak (OIDC) with JWT tokens

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm 8+
- Docker & Docker Compose
- PostgreSQL client tools (for database management)

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Start Infrastructure
```bash
docker compose -f infra/docker-compose.dev.yml up -d
```

### 3. Wait for Dependencies
```bash
pnpm wait-for-deps
```

### 4. Run Database Migrations
```bash
pnpm db:migrate
```

### 5. Seed Databases
```bash
pnpm db:seed
```

### 6. Start Development
```bash
pnpm dev
```

## 📊 Service URLs

| Service | URL | Description |
|---------|-----|-------------|
| Gateway | http://localhost:4000/graphql | GraphQL API Gateway |
| Identity | http://localhost:3001/graphql | User management |
| Aigameria | http://localhost:3002/graphql | Gaming platform |
| Drvetify | http://localhost:3003/graphql | Pet care platform |
| Adventurease | http://localhost:3004/graphql | Adventure planning |
| Wallet | http://localhost:3005/graphql | Wallet service |
| Notifications | http://localhost:3006/graphql | Notification service |
| Media | http://localhost:3007/graphql | Media service |

## 🔧 Infrastructure URLs

| Service | URL | Description |
|---------|-----|-------------|
| Keycloak | http://localhost:8080 | Authentication |
| Redis | localhost:6379 | Cache & Rate Limiting |
| Kafka | localhost:19092 | Message Queue |
| MinIO | http://localhost:9001 | Object Storage |
| OpenSearch | http://localhost:9200 | Search Engine |
| OpenSearch Dashboards | http://localhost:5601 | Search UI |

## 📋 GraphQL API Examples

### Query Current User
```graphql
query Me {
  me {
    id
    email
    username
    roles
  }
}
```

### Add Analysis
```graphql
mutation AddAnalysis($input: AnalysisInput!) {
  addAnalysis(input: $input) {
    success
    message
    analysisId
  }
}
```

Variables:
```json
{
  "input": {
    "app": "aigameria",
    "userId": "user-id",
    "data": {
      "score": 85,
      "bot": "bot1",
      "segment": "seg1"
    }
  }
}
```

### Switch Bot
```graphql
mutation SwitchBot($input: SwitchBotInput!) {
  switchBot(input: $input) {
    success
    message
    newBot
  }
}
```

### Subscribe to Analysis Progress
```graphql
subscription AnalysisProgress($userId: ID!, $app: App!) {
  analysisProgress(userId: $userId, app: $app) {
    progress
    currentSegment
    message
  }
}
```

## 🔐 Authentication

The system uses Keycloak for authentication. To test with curl:

```bash
# Get access token from Keycloak
TOKEN=$(curl -X POST http://localhost:8080/realms/petrosapp/protocol/openid_connect/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=password&client_id=petrosapp-gateway&username=admin&password=admin")

# Use token in GraphQL requests
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"query": "query { me { id email } }"}'
```

## 🗄️ Database Management

### Migrations
```bash
# Run migrations for all services
pnpm db:migrate

# Run migration for specific service
cd services/aigameria-svc && pnpm db:migrate
```

### Seeding
```bash
# Seed all databases
pnpm db:seed

# Seed specific service
cd services/aigameria-svc && pnpm db:seed
```

### Database Studio
```bash
# Open Prisma Studio for specific service
cd services/aigameria-svc && pnpm db:studio
```

## 📁 Project Structure

```
monorepo/
├── apps/
│   ├── gateway/                 # Apollo Federation Gateway
│   └── web-admin/              # Admin dashboard (placeholder)
├── services/
│   ├── identity-svc/           # User management
│   ├── aigameria-svc/         # Gaming platform
│   ├── drvetify-svc/          # Pet care platform
│   ├── adventurease-svc/      # Adventure planning
│   ├── wallet-svc/            # Wallet service
│   ├── notifications-svc/     # Notification service
│   ├── media-svc/             # Media service
│   └── analytics-collector/   # Analytics worker
├── packages/
│   ├── common/                # Shared utilities
│   └── proto/                 # Event schemas
├── infra/
│   ├── docker-compose.dev.yml # Development infrastructure
│   ├── k8s/                   # Kubernetes manifests
│   └── scripts/               # Setup scripts
└── README.md
```

## 🔄 Event-Driven Architecture

The system uses Kafka for event-driven communication:

### Event Topics
- `ai.analysis.updated` - AI analysis progress updates
- `user.created` - New user registrations
- `wallet.tx.created` - Wallet transactions
- `media.uploaded` - File uploads
- `notification.send` - Notification requests

### Event Flow
1. Services publish events to Kafka topics
2. Analytics collector consumes events
3. Real-time updates pushed via GraphQL subscriptions
4. Redis used for caching and rate limiting

## 🚀 Production Deployment

### Kubernetes
```bash
# Deploy to Kubernetes
kubectl apply -f infra/k8s/

# Update secrets
kubectl create secret generic app-secrets \
  --from-literal=POSTGRES_URL=your-db-url \
  --from-literal=KEYCLOAK_CLIENT_SECRET=your-secret
```

### Environment Variables
Each service requires:
- `POSTGRES_URL` - Database connection
- `REDIS_URL` - Redis connection
- `KAFKA_BROKERS` - Kafka brokers
- `KEYCLOAK_*` - Authentication config
- `S3_*` - Object storage config

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests for specific service
cd services/aigameria-svc && pnpm test

# Run E2E tests
pnpm test:e2e
```

## 📝 Development

### Adding New Service
1. Create service directory in `services/`
2. Add GraphQL schema and resolvers
3. Set up Prisma schema
4. Add to gateway service list
5. Update docker-compose if needed

### Adding New Event
1. Define schema in `packages/proto/`
2. Add Kafka topic configuration
3. Update analytics collector
4. Add GraphQL subscription if needed

## 🔍 Monitoring

- **Logs**: Structured logging with Pino
- **Metrics**: Prometheus metrics (to be added)
- **Tracing**: OpenTelemetry integration (to be added)
- **Health Checks**: Built-in health endpoints

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Add tests
5. Submit pull request

## 📄 License

MIT License - see LICENSE file for details.

---

**Built with ❤️ using NestJS, Apollo Federation, Kafka, and modern microservices patterns.**
