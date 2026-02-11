Backend Structure

src/api: Handles HTTP layer

Controllers (order.controller.ts): Receive requests and call services.

Middleware (validation.middleware.ts): Validates request payloads.

Routes (order.routes.ts & .test.ts): Define REST endpoints and their tests.

src/application/services: Business logic layer

order.service.ts, pricing.service.ts: Core operations separated for single responsibility.

.test.ts files ensure unit tests for services.

src/domain: Domain models

Entities (order.entity.ts, customer.entity.ts): Represent main objects.

Enums/types: Shared type definitions.

src/infrastructure: Data and utility layer

Repositories: Data access logic.

Utils (errors.ts, id.generator.ts): Custom error handling and utilities.

Config & setup:

app.ts, server.ts: Bootstrapping the Express server.

jest.config.js & coverage: Testing setup.

Key Design Decisions & Tradeoffs

Separation of concerns: Controllers → Services → Repositories → Entities.

Tradeoff: More boilerplate, but improves maintainability and testability.

Middleware for validation: Keeps controllers clean.

Unit tests per layer: Ensures logic correctness but increases initial dev time.

Improvements with More Time

Implement dependency injection for better testing and flexibility.

Add more comprehensive error handling (global error handler, logging).

Integrate DTOs and response shaping for consistent API responses.

Future Extensions

Add authentication & authorization (JWT, role-based access).

Introduce caching layer (Redis) for performance.

Implement microservices or event-driven architecture for scaling.

Extend frontend integration with API versioning and documentation (Swagger).