# [Feature Name] - Product Requirements Prompt (PRP)

## META
- **PRP ID**: PRP-XXX
- **Created**: [YYYY-MM-DD]
- **Status**: Draft | Review | Approved | Implemented
- **Target Tool**: [Windsurf | Cursor | Claude Code | etc.]
- **Workflow**: Rapid (Context Engineering)

---

## FEATURE

### Core Functionality
[Describe the specific functionality required in 2-3 clear sentences. Focus on WHAT and WHY, not HOW.]

**Example**:
Build user authentication with JWT tokens that allows users to securely log in, maintain sessions across page refreshes, and automatically log out after token expiration. This enables protected routes and personalized user experiences.

### User Value
[Explain why this matters to users - the "so that" part]

**Example**:
So that users can securely access their personal data and the system can maintain user sessions without requiring repeated logins while ensuring security through automatic token expiration.

### Success Criteria
- [ ] [Measurable criterion 1 - specific and verifiable]
- [ ] [Measurable criterion 2 - specific and verifiable]
- [ ] [Measurable criterion 3 - specific and verifiable]

**Example**:
- [ ] Users can log in with email/password and receive JWT token
- [ ] Protected routes redirect unauthenticated users to login
- [ ] Tokens automatically refresh before expiration
- [ ] Users can log out and tokens are invalidated
- [ ] Failed login attempts are rate-limited (5 per 15 minutes)

---

## EXAMPLES

### Relevant Code Patterns

**Files to Reference**:
```
examples/auth-pattern.ts
examples/api-client.ts
examples/error-handling.ts
```

**Explanation**:
[Describe what patterns the AI should follow from these examples]

**Example**:
- `auth-pattern.ts` demonstrates JWT token generation and validation using industry best practices
- `api-client.ts` shows how to handle API calls with automatic token refresh
- `error-handling.ts` provides patterns for graceful error handling with user-friendly messages

### Similar Implementations

**Location**: `src/features/session-management`

**Pattern to Follow**:
[Specific pattern like error handling, API structure, state management, etc.]

**Example**:
Follow the error handling pattern from session-management where errors are caught at the boundary, logged with context, and returned to the user with actionable messages.

---

## DOCUMENTATION

### Framework Documentation

**Primary**: Use @context7 for current documentation
```
@context7 express v4.18
@context7 jsonwebtoken
@context7 bcrypt
```

**API References**:
- JWT: https://jwt.io/introduction
- bcrypt: https://github.com/kelektiv/node.bcrypt.js#readme
- Express middleware: https://expressjs.com/en/guide/using-middleware.html

### MCP Server References

**DeepWiki** (for understanding implementations):
```
@deepwiki auth0/node-jsonwebtoken
@deepwiki expressjs/express
```

**Brave Search** (if documentation gaps exist):
- Latest JWT security best practices
- Common JWT vulnerabilities and mitigations

---

## TECHNICAL CONTEXT

### Technology Stack
- **Language/Version**: TypeScript 5.3
- **Runtime**: Node.js 20 LTS
- **Framework**: Express 4.18
- **Dependencies**:
  - jsonwebtoken 9.x
  - bcrypt 5.x
  - express-rate-limit 7.x
- **Database**: PostgreSQL 15 (for user storage)
- **Testing**: Jest 29.x

### Architecture Constraints

[Any architectural decisions that must be followed]

**Example**:
- Must integrate with existing User model in database
- Must use httpOnly cookies for token storage (not localStorage)
- Must implement refresh token rotation for security
- Must follow RESTful API conventions established in project

---

## OTHER CONSIDERATIONS

### Common Pitfalls

1. **JWT Secret Security**
   - NEVER hardcode secrets in code
   - Use environment variables
   - Rotate secrets periodically

2. **Token Storage**
   - Don't use localStorage (XSS vulnerable)
   - Use httpOnly cookies
   - Set secure flag in production

3. **Password Hashing**
   - Always use bcrypt (not md5 or sha)
   - Use appropriate cost factor (12 recommended)
   - Salt is automatic with bcrypt

4. **Rate Limiting**
   - Implement before authentication middleware
   - Use distributed store (Redis) if multiple servers
   - Return appropriate headers (X-RateLimit-*)

### Performance Requirements
- Login response time: < 200ms (p95)
- Token validation: < 10ms (p95)
- Password hashing: < 300ms (acceptable for security)

### Security Considerations

**Authentication**:
- Passwords must be hashed with bcrypt (cost factor 12)
- JWT tokens expire after 1 hour
- Refresh tokens expire after 7 days
- Implement token rotation

**Rate Limiting**:
- 5 failed attempts per 15 minutes per IP
- 100 requests per 15 minutes per user (authenticated)

**Data Sensitivity**:
- Never log passwords (even hashed)
- Tokens are sensitive - careful with logging
- Audit trail for login attempts

**Compliance**:
- OWASP Top 10 compliance
- Store only necessary user data
- Implement secure password reset flow

---

## VALIDATION

### Test Commands

**Commands that must pass for completion**:

```bash
# Unit tests
npm test -- auth.test.ts

# Integration tests
npm test -- auth-integration.test.ts

# E2E tests
npm run test:e2e -- auth-flow.spec.ts

# Test login endpoint
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test protected route
curl http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer <token>"

# Verify rate limiting
for i in {1..6}; do
  curl -X POST http://localhost:3000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@example.com","password":"wrong"}'
done
```

### Expected Output

**Successful Login**:
```json
{
  "success": true,
  "user": {
    "id": "123",
    "email": "test@example.com",
    "name": "Test User"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Failed Login**:
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

**Rate Limited**:
```json
{
  "success": false,
  "error": "Too many attempts. Please try again in 15 minutes."
}
```

### Acceptance Tests

1. **Login Flow**:
   - User enters valid credentials → receives token
   - User enters invalid credentials → receives error
   - User exceeds rate limit → receives 429 error

2. **Token Validation**:
   - Valid token → access granted
   - Expired token → 401 error
   - Invalid token → 401 error

3. **Protected Routes**:
   - Authenticated user → access granted
   - Unauthenticated user → redirect to login

4. **Token Refresh**:
   - Refresh token before expiry → new token issued
   - Expired refresh token → require re-login

---

## IMPLEMENTATION GUIDANCE

### Step-by-Step Approach

#### Phase 1: Tests First (TDD)
1. Write unit tests for password hashing
2. Write unit tests for token generation
3. Write unit tests for token validation
4. Write integration tests for login endpoint
5. Write integration tests for protected routes

#### Phase 2: Core Implementation
1. Implement password hashing utilities
2. Implement token generation utilities
3. Implement token validation middleware
4. Implement login endpoint
5. Implement logout endpoint

#### Phase 3: Integration and Edge Cases
1. Integrate with existing User model
2. Implement rate limiting middleware
3. Implement token refresh endpoint
4. Add error handling for all failure modes
5. Add logging for security events

#### Phase 4: Validation and Documentation
1. Run all tests (must pass 100%)
2. Test with curl/Postman
3. Verify rate limiting works
4. Update API documentation
5. Update README with authentication section

### Constitutional Check

Before starting implementation, verify:

- [ ] **Article 1**: Specification complete (this PRP)
- [ ] **Article 2**: Tests written first (Phase 1)
- [ ] **Article 3**: Simplicity maintained (no over-engineering)
- [ ] **Article 4**: Documentation structured (this file + code docs)
- [ ] **Article 5**: Key decisions saved to mem0
- [ ] **Article 6**: Using Dev agent with context patterns
- [ ] **Article 7**: Constitutional validation completed
- [ ] **Article 8**: Security by design (see Security section)
- [ ] **Article 9**: Performance requirements defined (see above)

---

## EXECUTION

### Command to Execute

```bash
/execute-prp PRPs/user-authentication.md
```

### Self-Correction Loop

The AI agent will:

1. **Implement** based on this PRP with full context
2. **Run validation** commands from VALIDATION section
3. **Analyze failures** if any tests fail
4. **Fix issues** and iterate
5. **Repeat** steps 2-4 until all validations pass
6. **Report completion** with evidence:
   - All tests passing
   - Curl commands successful
   - Rate limiting verified
   - Documentation updated

### Context Engineering During Execution

**SELECT** (before starting):
- Read this PRP completely
- @context7 for current library docs
- /mem0 retrieve for auth patterns
- Review examples/ folder

**WRITE** (during implementation):
- /mem0 save key decisions
- Document WHY in code
- Update story status

**COMPRESS** (if context grows):
- Summarize completed phases
- Keep only active work in context

**ISOLATE** (for focused work):
- Separate test context from implementation
- Focus on one phase at a time

---

## NOTES

### Additional Context

[Any additional context, references, or considerations that don't fit above sections]

**Example**:
- Existing authentication is basic HTTP auth (to be replaced)
- Need migration script for existing users (separate story)
- Mobile app will use same JWT tokens
- Consider OAuth integration in future (not this PRP)

### References

- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [bcrypt Security](https://auth0.com/blog/hashing-in-action-understanding-bcrypt/)

### Stakeholder Notes

[Notes from stakeholders, product owners, or team discussions]

---

**PRP Version**: 1.0.0
**Template Version**: 1.0.0
**Framework**: AgentDevFramework
**Methodology**: Context Engineering (Rapid Workflow)
