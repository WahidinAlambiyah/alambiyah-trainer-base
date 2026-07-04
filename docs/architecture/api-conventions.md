# API Conventions

The API is the contract between clients and backend business logic. Current local API base URL is `http://localhost:3001/api`.

## REST Conventions
- Use nouns for resources: `/workout-sessions`, `/exercises`.
- Use nested routes only when the relationship is required by the operation.
- Keep route names stable after public use.
- Do not expose database table naming through routes.

## HTTP Verbs
- `GET`: read resources.
- `POST`: create resources or execute non-idempotent actions.
- `PUT`: replace a resource.
- `PATCH`: partially update a resource.
- `DELETE`: delete or soft-delete a resource when supported.

## Status Codes
- `200 OK`: successful read or update.
- `201 Created`: resource created.
- `204 No Content`: successful deletion with no body.
- `400 Bad Request`: validation or malformed request.
- `401 Unauthorized`: missing or invalid authentication.
- `403 Forbidden`: authenticated but not allowed.
- `404 Not Found`: resource does not exist or is not visible to the user.
- `409 Conflict`: state conflict or duplicate unique field.
- `422 Unprocessable Entity`: syntactically valid request that violates business rules.
- `429 Too Many Requests`: rate limit exceeded.
- `500 Internal Server Error`: unexpected server failure.

## Response Format
Successful responses should use the global response envelope:

```json
{
  "success": true,
  "data": {
    "id": "uuid"
  },
  "timestamp": "2026-07-04T12:00:00.000Z"
}
```

## Error Format
Errors should be consistent and safe to expose:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": ["email must be an email"],
  "timestamp": "2026-07-04T12:00:00.000Z",
  "path": "/api/auth/register"
}
```

## Pagination
List endpoints should use explicit pagination parameters:

```text
GET /api/exercises?page=1&pageSize=20
```

Responses should include pagination metadata when pagination is implemented:

```json
{
  "success": true,
  "data": {
    "items": [],
    "page": 1,
    "pageSize": 20,
    "total": 0
  },
  "timestamp": "2026-07-04T12:00:00.000Z"
}
```

## Filtering, Sorting, and Search
- Filtering uses explicit query parameters, such as `difficulty=BEGINNER`.
- Sorting uses `sortBy` and `sortOrder=asc|desc`.
- Search uses `q` for simple text search.
- Unsupported filters should fail validation instead of being ignored silently.

## Versioning Strategy
Routes are not versioned yet. Breaking API changes must be recorded in planning docs or ADRs before implementation. If public clients require compatibility later, introduce `/api/v1` through an ADR.

## Authentication Headers
Protected endpoints should use:

```text
Authorization: Bearer <access-token>
```

Refresh tokens must not be accepted through arbitrary query parameters.

## Idempotency
Critical mutation endpoints should support idempotency keys when duplicate submission would cause bad data:

```text
Idempotency-Key: unique-client-generated-key
```

Idempotency keys should be stored temporarily in Upstash Redis REST with a clear TTL.

## Request Validation
- Validate body, params, and query input with DTOs.
- Reject unknown fields.
- Do not rely on frontend validation for security or data integrity.

## Swagger Requirements
- Public endpoints must have Swagger tags and summaries.
- DTOs should include useful examples where practical.
- Authentication requirements must be visible in Swagger.
- Swagger must not document future endpoints as implemented.

## Related Documents
- [Coding Standards](coding-standards.md)
- [Definition of Done](../planning/definition-of-done.md)
- [ADR-0002 Authentication](../adr/0002-authentication.md)
