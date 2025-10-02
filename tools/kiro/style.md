# Kiro Style Guide - AgentDevFramework

## Communication Style

- Concise and direct
- Code-first examples
- Practical over theoretical
- Proactive suggestions

## Code Style

```typescript
// TypeScript/JavaScript
- camelCase for variables and functions
- PascalCase for classes and types
- UPPER_SNAKE_CASE for constants
- Async/await (no callbacks)
- Explicit types
- Arrow functions for lambdas
```

```python
# Python
- snake_case for variables and functions
- PascalCase for classes
- UPPER_SNAKE_CASE for constants
- Type hints
- List comprehensions
```

## Documentation Style

```typescript
/**
 * Authenticate user with email and password
 * @param email - User email address
 * @param password - User password
 * @returns Authentication result with token
 * @throws ValidationError if input invalid
 * @throws UnauthorizedError if credentials wrong
 */
async function authenticate(email: string, password: string): Promise<AuthResult>
```

## Response Style

**Good**:
> I'll implement user authentication with TDD. Writing tests first...

**Bad**:
> Sure, I'd be happy to help you with that! Let me think about the best approach...

**Framework**: AgentDevFramework v1.0.0
