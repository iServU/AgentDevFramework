# Kiro Technical Context - AgentDevFramework

## TDD Workflow

1. **RED**: Write test (must fail)
2. **GREEN**: Minimal implementation
3. **REFACTOR**: Improve while tests pass

## Code Quality Standards

- Functions <20 lines
- >80% test coverage
- Single responsibility
- Pure functions preferred
- JSDoc for public APIs

## Security

- JWT authentication
- RBAC authorization
- Input validation (Zod/Joi)
- Rate limiting
- OWASP Top 10 compliance

## Performance

- Database indexes
- Redis caching
- <200ms response time (p95)
- Avoid N+1 queries

## Error Handling

```typescript
export class AppError extends Error {
  constructor(public message: string, public statusCode: number) {
    super(message);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) { super(message, 400); }
}
```

## Testing Pattern

```typescript
describe('Feature', () => {
  test('should do something', async () => {
    // Arrange
    const input = setupInput();

    // Act
    const result = await feature.doSomething(input);

    // Assert
    expect(result).toBe(expected);
  });
});
```

**Framework**: AgentDevFramework v1.0.0
