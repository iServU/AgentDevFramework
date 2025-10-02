# Base PRP: Stripe Payment Integration

**Level**: 2 (Specification-Driven / Balanced)
**Template**: prp_base.md (Comprehensive Feature Implementation)
**Time Estimate**: 30-45 minutes upfront + 2-3 hours implementation
**Framework Elements**: BMAD (Dev+QA agents), Spec-Kit (validation gates), PRPs (comprehensive context)

---

name: "Payment Integration - Stripe Checkout Implementation"
description: |
  Full-featured Stripe payment integration with checkout flow, webhook handling,
  subscription management, and comprehensive error recovery.

---

## Goal

**Feature Goal**: Implement complete Stripe payment infrastructure for subscription-based SaaS

**Deliverable**: Production-ready payment system with:
- Stripe Checkout session creation
- Webhook endpoint for payment events
- Subscription status tracking
- Payment method management
- Invoice generation and email
- Compliance with PCI DSS (via Stripe)

**Success Definition**:
- Users can subscribe to Pro plan ($29/month)
- Payment success triggers account upgrade
- Failed payments handled with retry logic
- All payment events logged and monitored
- Zero PCI compliance violations

---

## User Persona

**Target User**: Small business owner upgrading from free to paid plan

**Use Case**: User reaches free tier limits, wants Pro features

**User Journey**:
1. User clicks "Upgrade to Pro" button
2. Redirected to Stripe Checkout (secure, hosted page)
3. Enters payment details on Stripe's form
4. On success, redirected back with confirmation
5. Account immediately upgraded to Pro tier
6. Receives invoice email from Stripe
7. Can manage payment method in settings

**Pain Points Addressed**:
- Current: Manual payment via email (slow, error-prone)
- Current: No automated subscription management
- Current: Lost revenue from failed payments
- Solution: Automated, secure, industry-standard flow

---

## Why

**Business Value**:
- Enable recurring revenue model
- Reduce manual payment processing (saves 10 hours/week)
- Improve conversion rate (industry average: 15% vs our current 5% manual)
- Professional payment experience builds trust
- Scalable to 10,000+ customers

**Integration with Existing Features**:
- User authentication (existing)
- Account tier system (existing)
- Email notifications (existing - Sendgrid)
- Admin dashboard (needs payment view addition)

**Problems This Solves**:
- Manual payment tracking errors
- Delayed account upgrades (currently 24-48 hours)
- No automatic dunning management
- Missing revenue from expired cards
- Lack of payment analytics

**For Whom**:
- Primary: End users (seamless payment)
- Secondary: Finance team (automated reconciliation)
- Tertiary: Customer support (self-service payment management)

---

## What

### User-Visible Behavior

**Checkout Flow**:
```
User Dashboard → "Upgrade" Button → Loading State (2s) →
Stripe Checkout Page → Payment Entry → Success/Failure →
Redirect to Dashboard → Confirmation Toast → Account Upgraded
```

**Payment Method Management**:
```
Settings → Billing Tab → Current Card Display →
"Update Payment Method" → Stripe Portal → Update → Sync Status
```

**Invoice History**:
```
Settings → Billing → Invoices List → Download PDF → Email Receipt
```

### Technical Requirements

**API Endpoints** (New):
- `POST /api/stripe/create-checkout-session` - Initiate payment
- `POST /api/stripe/webhook` - Handle Stripe events
- `POST /api/stripe/create-portal-session` - Customer portal access
- `GET /api/stripe/subscription-status` - Check current status

**Database Schema** (New Tables):
```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  stripe_customer_id VARCHAR(255) NOT NULL,
  stripe_subscription_id VARCHAR(255),
  status VARCHAR(50) NOT NULL, -- active, cancelled, past_due, etc.
  plan_id VARCHAR(100) NOT NULL,
  current_period_start TIMESTAMP,
  current_period_end TIMESTAMP,
  cancel_at_period_end BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE payment_events (
  id UUID PRIMARY KEY,
  subscription_id UUID REFERENCES subscriptions(id),
  stripe_event_id VARCHAR(255) UNIQUE NOT NULL,
  event_type VARCHAR(100) NOT NULL,
  amount INTEGER, -- in cents
  currency VARCHAR(3) DEFAULT 'usd',
  status VARCHAR(50),
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe_customer ON subscriptions(stripe_customer_id);
CREATE INDEX idx_payment_events_subscription ON payment_events(subscription_id);
CREATE INDEX idx_payment_events_type ON payment_events(event_type);
```

### Success Criteria

**Functional**:
- [ ] User can complete checkout in < 3 minutes
- [ ] Successful payment upgrades account within 30 seconds
- [ ] Failed payment shows clear error message
- [ ] Webhook processes events idempotently (no duplicates)
- [ ] Subscription status syncs correctly

**Non-Functional**:
- [ ] Checkout page loads in < 2 seconds
- [ ] Webhook endpoint responds in < 3 seconds
- [ ] 99.9% uptime for payment endpoints
- [ ] PCI DSS compliant (via Stripe)
- [ ] GDPR compliant data handling

**Edge Cases**:
- [ ] Network timeout during checkout
- [ ] User closes checkout page mid-payment
- [ ] Webhook received multiple times (idempotency)
- [ ] Subscription cancelled then immediately reactivated
- [ ] Payment method expires during active subscription

---

## All Needed Context

### Context Completeness Check

_"If someone knew nothing about this codebase, would they have everything needed to implement this successfully?"_

✅ **YES** - This PRP includes:
- Complete API documentation
- Database schema with migrations
- Existing codebase patterns referenced
- External dependencies specified
- Security considerations detailed
- Testing strategy comprehensive
- Validation commands executable

### Documentation & References

```yaml
MUST READ - Include these in your context window:

- url: https://stripe.com/docs/api/checkout/sessions/create
  why: Official Stripe Checkout Session API - exact parameters needed
  critical: Must use 'payment' mode, not 'setup'. Price ID must exist in Stripe dashboard.

- url: https://stripe.com/docs/webhooks/best-practices
  why: Webhook security and idempotency patterns
  critical: ALWAYS verify webhook signature. Store stripe_event_id to prevent duplicates.

- url: https://stripe.com/docs/billing/subscriptions/overview
  why: Subscription lifecycle and status meanings
  critical: 'past_due' requires dunning, 'incomplete' may need payment method update

- file: src/api/routes/payments.ts
  why: Existing payment-related routes structure
  pattern: Express router with error middleware wrapper
  gotcha: All routes must use asyncHandler wrapper for error propagation

- file: src/services/emailService.ts
  why: Email sending pattern for invoice notifications
  pattern: Template-based emails with SendGrid
  gotcha: Must use transaction emails (not marketing) for payment receipts

- file: src/middleware/auth.ts
  lines: 45-67
  why: Authentication pattern for protected routes
  pattern: JWT verification middleware with user attachment to req.user

- docfile: PRPs/ai_docs/stripe-integration-guide.md
  why: Our custom Stripe integration patterns and conventions
  section: "Error Handling" and "Webhook Security"
```

### Current Codebase Tree

```bash
src/
├── api/
│   ├── routes/
│   │   ├── auth.ts          # Auth routes (login, register)
│   │   ├── users.ts         # User management routes
│   │   └── payments.ts      # EXISTING - minimal, needs expansion
│   └── middleware/
│       ├── auth.ts          # JWT authentication
│       ├── validation.ts    # Request validation
│       └── errorHandler.ts  # Global error handling
├── services/
│   ├── authService.ts       # Auth business logic
│   ├── userService.ts       # User management
│   ├── emailService.ts      # SendGrid integration
│   └── stripeService.ts     # EXISTS but minimal - needs full implementation
├── models/
│   ├── User.ts              # User model (Prisma)
│   └── Subscription.ts      # NEW - needs creation
├── types/
│   ├── express.d.ts         # Express type extensions
│   └── stripe.d.ts          # NEW - Stripe type definitions
├── utils/
│   ├── logger.ts            # Winston logging
│   ├── errors.ts            # Custom error classes
│   └── validators.ts        # Validation helpers
└── config/
    ├── database.ts          # Database configuration
    ├── stripe.ts            # NEW - Stripe configuration
    └── env.ts               # Environment variables
```

### Desired Codebase Tree (After Implementation)

```bash
src/
├── api/
│   └── routes/
│       └── payments.ts      # UPDATED - full Stripe routes
├── services/
│   ├── stripeService.ts     # UPDATED - comprehensive Stripe logic
│   └── subscriptionService.ts  # NEW - subscription management
├── models/
│   ├── Subscription.ts      # NEW - subscription model
│   └── PaymentEvent.ts      # NEW - payment event log
├── types/
│   └── stripe.d.ts          # NEW - type definitions
├── config/
│   └── stripe.ts            # NEW - Stripe configuration
└── webhooks/
    └── stripeWebhook.ts     # NEW - webhook handler
```

### Known Gotchas & Library Quirks

```typescript
// CRITICAL: Stripe webhook signature verification
// Must use raw body, not parsed JSON
app.post('/api/stripe/webhook',
  express.raw({ type: 'application/json' }), // RAW body required
  stripeWebhookHandler
);
// If you use express.json() before this, verification will FAIL

// CRITICAL: Idempotency for webhooks
// Stripe may send same event multiple times
// Check if stripe_event_id already processed before handling
const existingEvent = await PaymentEvent.findOne({ stripe_event_id: event.id });
if (existingEvent) {
  return res.status(200).json({ received: true }); // Already processed
}

// CRITICAL: Checkout Session expires in 24 hours
// Don't store checkout session ID for later use
// Generate new session each time user clicks "Pay"

// GOTCHA: Stripe test mode vs live mode
// Keys must match: test key with test data only
// Use process.env.NODE_ENV to determine mode
const stripeKey = process.env.NODE_ENV === 'production'
  ? process.env.STRIPE_SECRET_KEY_LIVE
  : process.env.STRIPE_SECRET_KEY_TEST;

// GOTCHA: Amount must be in cents (smallest currency unit)
// $29.00 = 2900 (cents)
const amount = Math.round(price * 100);

// GOTCHA: Subscription status timing
// Webhook arrives BEFORE Checkout success redirect
// Frontend must poll /subscription-status after redirect
// Don't rely on immediate upgrade on redirect

// GOTCHA: Customer object required before subscription
// Create Stripe Customer first, then subscription
// Link customer ID to user in database immediately
```

---

## Implementation Blueprint

### Data Models and Structure

Create the core data models to ensure type safety and consistency.

```typescript
// prisma/schema.prisma additions

model Subscription {
  id                    String   @id @default(uuid())
  userId                String   @map("user_id")
  stripeCustomerId      String   @map("stripe_customer_id") @db.VarChar(255)
  stripeSubscriptionId  String?  @map("stripe_subscription_id") @db.VarChar(255)
  status                String   @db.VarChar(50) // active, cancelled, past_due, etc.
  planId                String   @map("plan_id") @db.VarChar(100)
  currentPeriodStart    DateTime? @map("current_period_start")
  currentPeriodEnd      DateTime? @map("current_period_end")
  cancelAtPeriodEnd     Boolean  @default(false) @map("cancel_at_period_end")
  createdAt             DateTime @default(now()) @map("created_at")
  updatedAt             DateTime @updatedAt @map("updated_at")

  user                  User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  paymentEvents         PaymentEvent[]

  @@index([userId])
  @@index([stripeCustomerId])
  @@map("subscriptions")
}

model PaymentEvent {
  id                String   @id @default(uuid())
  subscriptionId    String   @map("subscription_id")
  stripeEventId     String   @unique @map("stripe_event_id") @db.VarChar(255)
  eventType         String   @map("event_type") @db.VarChar(100)
  amount            Int?     // in cents
  currency          String   @default("usd") @db.VarChar(3)
  status            String?  @db.VarChar(50)
  metadata          Json?
  createdAt         DateTime @default(now()) @map("created_at")

  subscription      Subscription @relation(fields: [subscriptionId], references: [id], onDelete: Cascade)

  @@index([subscriptionId])
  @@index([eventType])
  @@map("payment_events")
}

// Update User model
model User {
  // ... existing fields ...
  subscriptions     Subscription[]
}
```

### Implementation Tasks (Ordered by Dependencies)

```yaml
Task 1: CREATE src/config/stripe.ts
  - IMPLEMENT: Stripe instance initialization with proper configuration
  - FOLLOW pattern: src/config/database.ts (configuration module structure)
  - NAMING: Export const `stripe` as singleton
  - PLACEMENT: Config directory for centralized configuration
  - CRITICAL: Separate test/live keys based on NODE_ENV

Task 2: RUN prisma migration
  - COMMAND: npx prisma migrate dev --name add_subscriptions
  - VERIFY: Migration files created in prisma/migrations/
  - VALIDATE: npx prisma generate && npx prisma migrate deploy

Task 3: CREATE src/services/subscriptionService.ts
  - IMPLEMENT: SubscriptionService class with CRUD operations
  - METHODS: create, update, cancel, getByUser, syncFromStripe
  - FOLLOW pattern: src/services/userService.ts (service layer structure)
  - DEPENDENCIES: Prisma client, Stripe SDK
  - ERROR HANDLING: Wrap all Stripe calls in try/catch with logging

Task 4: CREATE src/services/stripeService.ts
  - IMPLEMENT: StripeService with all Stripe API interactions
  - METHODS:
    - createCheckoutSession(userId, priceId)
    - createCustomerPortalSession(customerId)
    - handleWebhookEvent(event)
    - createCustomer(userEmail, userId)
  - FOLLOW pattern: Service layer with async/await
  - CRITICAL: Webhook handling must be idempotent

Task 5: CREATE src/api/routes/payments.ts
  - IMPLEMENT: Express routes for payment operations
  - ROUTES:
    - POST /create-checkout-session (authenticated)
    - POST /webhook (public, signature-verified)
    - POST /create-portal-session (authenticated)
    - GET /subscription-status (authenticated)
  - FOLLOW pattern: src/api/routes/auth.ts (route structure)
  - MIDDLEWARE: Use auth middleware except for webhook

Task 6: CREATE src/webhooks/stripeWebhook.ts
  - IMPLEMENT: Webhook handler with event routing
  - EVENTS TO HANDLE:
    - checkout.session.completed
    - customer.subscription.updated
    - customer.subscription.deleted
    - invoice.payment_succeeded
    - invoice.payment_failed
  - PATTERN: Event-driven architecture with switch/case
  - CRITICAL: Verify signature, log all events, handle idempotently

Task 7: UPDATE src/api/routes/index.ts
  - MODIFY: Register payments routes
  - ADD: app.use('/api/stripe', paymentsRouter)
  - CRITICAL: Webhook route MUST come before express.json() middleware
  - PATTERN: Follow existing route registration

Task 8: CREATE src/services/tests/stripeService.test.ts
  - IMPLEMENT: Unit tests for StripeService
  - MOCK: All Stripe API calls using jest.mock
  - TEST CASES:
    - Successful checkout session creation
    - Customer creation and linking
    - Webhook event processing (each type)
    - Error handling (network failures, invalid data)
    - Idempotency (duplicate event IDs)
  - COVERAGE: 95%+ for critical payment logic

Task 9: CREATE src/api/tests/payments.integration.test.ts
  - IMPLEMENT: Integration tests for payment routes
  - USE: Stripe test mode with test API keys
  - TEST SCENARIOS:
    - Complete checkout flow (mock Stripe redirect)
    - Webhook delivery and processing
    - Subscription status retrieval
    - Portal session creation
  - ASSERTIONS: Database state, response codes, error handling
```

### Implementation Patterns & Key Details

```typescript
// PATTERN: Checkout Session Creation
export const createCheckoutSession = async (userId: string, priceId: string) => {
  // 1. Get or create Stripe customer
  const user = await prisma.user.findUnique({ where: { id: userId } });
  let stripeCustomerId = user.stripeCustomerId;

  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { userId }
    });
    stripeCustomerId = customer.id;
    await prisma.user.update({
      where: { id: userId },
      data: { stripeCustomerId }
    });
  }

  // 2. Create checkout session
  const session = await stripe.checkout.sessions.create({
    customer: stripeCustomerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{
      price: priceId,
      quantity: 1,
    }],
    success_url: `${process.env.FRONTEND_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/billing/cancelled`,
    metadata: { userId }
  });

  return session;
};

// PATTERN: Webhook Signature Verification
export const verifyWebhookSignature = (
  payload: string | Buffer,
  signature: string
): Stripe.Event => {
  try {
    return stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    logger.error('Webhook signature verification failed', { error: err });
    throw new UnauthorizedError('Invalid webhook signature');
  }
};

// PATTERN: Idempotent Webhook Processing
export const processWebhookEvent = async (event: Stripe.Event) => {
  // Check if already processed
  const existing = await prisma.paymentEvent.findUnique({
    where: { stripeEventId: event.id }
  });

  if (existing) {
    logger.info('Event already processed', { eventId: event.id });
    return { processed: false, reason: 'duplicate' };
  }

  // Process event based on type
  switch (event.type) {
    case 'checkout.session.completed':
      await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
      break;
    case 'customer.subscription.updated':
      await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
      break;
    // ... other events
  }

  // Log event
  await prisma.paymentEvent.create({
    data: {
      stripeEventId: event.id,
      eventType: event.type,
      metadata: event.data.object as any,
      // ... other fields
    }
  });

  return { processed: true };
};

// PATTERN: Error Handling with Retry Logic
export const syncSubscriptionStatus = async (subscriptionId: string) => {
  const maxRetries = 3;
  let attempt = 0;

  while (attempt < maxRetries) {
    try {
      const stripeSubscription = await stripe.subscriptions.retrieve(subscriptionId);

      await prisma.subscription.update({
        where: { stripeSubscriptionId: subscriptionId },
        data: {
          status: stripeSubscription.status,
          currentPeriodStart: new Date(stripeSubscription.current_period_start * 1000),
          currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
        }
      });

      return stripeSubscription;
    } catch (error) {
      attempt++;
      if (attempt >= maxRetries) {
        logger.error('Failed to sync subscription after retries', { subscriptionId, error });
        throw error;
      }
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
    }
  }
};
```

### Integration Points

```yaml
DATABASE:
  migration: "Add subscriptions and payment_events tables"
  indexes: "user_id, stripe_customer_id, stripe_event_id"
  commands: |
    npx prisma migrate dev --name add_subscriptions
    npx prisma generate

CONFIG:
  add_to: src/config/stripe.ts
  pattern: "export const stripe = new Stripe(apiKey, { apiVersion: '2023-10-16' })"
  environment_vars:
    - STRIPE_SECRET_KEY_TEST
    - STRIPE_SECRET_KEY_LIVE
    - STRIPE_WEBHOOK_SECRET
    - STRIPE_PRICE_ID_PRO

ROUTES:
  add_to: src/api/routes/index.ts
  pattern: |
    // IMPORTANT: Webhook route with raw body BEFORE json middleware
    app.post('/api/stripe/webhook',
      express.raw({ type: 'application/json' }),
      stripeWebhookHandler
    );

    // Then other JSON routes
    app.use('/api/stripe', paymentsRouter);

EMAIL:
  integration: src/services/emailService.ts
  templates:
    - payment_success.html
    - payment_failed.html
    - subscription_cancelled.html
  triggers:
    - invoice.payment_succeeded → send receipt
    - invoice.payment_failed → send retry notice

FRONTEND:
  components_needed:
    - CheckoutButton.tsx
    - BillingSettings.tsx
    - InvoiceList.tsx
  api_calls:
    - POST /api/stripe/create-checkout-session
    - GET /api/stripe/subscription-status
    - POST /api/stripe/create-portal-session
```

---

## Validation Loop

### Level 1: Syntax & Style (Immediate Feedback)

```bash
# Type checking
npx tsc --noEmit

# Linting
npx eslint src/services/stripeService.ts src/webhooks/stripeWebhook.ts src/api/routes/payments.ts

# Format checking
npx prettier --check src/services/ src/webhooks/ src/api/

# Prisma schema validation
npx prisma validate

# Expected: Zero errors, zero warnings
```

### Level 2: Unit Tests (Component Validation)

```bash
# Run all payment-related unit tests
npm run test -- src/services/tests/stripeService.test.ts --coverage

# Run webhook tests specifically
npm run test -- src/webhooks/tests/stripeWebhook.test.ts

# Coverage requirements
npx nyc check-coverage \
  --lines 95 \
  --functions 95 \
  --branches 90 \
  --statements 95

# Expected: All tests pass, high coverage
```

**Success Criteria**:
- ✅ All unit tests green
- ✅ 95%+ coverage on payment services
- ✅ Webhook idempotency tests pass
- ✅ Error handling tested for all failure modes

### Level 3: Integration Testing (System Validation)

```bash
# Start test database
docker-compose up -d postgres-test

# Run migrations
DATABASE_URL=$TEST_DATABASE_URL npx prisma migrate deploy

# Start dev server
npm run dev:test &
DEV_PID=$!

# Run integration tests
npm run test:integration -- payments.integration.test.ts

# Test webhook with Stripe CLI
stripe listen --forward-to localhost:3000/api/stripe/webhook
# In another terminal:
stripe trigger checkout.session.completed

# Verify database state
psql $TEST_DATABASE_URL -c "SELECT * FROM subscriptions;"

# Cleanup
kill $DEV_PID
docker-compose down

# Expected: All integration tests pass, webhooks processed correctly
```

**Manual Testing Checklist**:
- [ ] Create checkout session via API
- [ ] Complete payment on Stripe Checkout page (test mode)
- [ ] Verify webhook received and processed
- [ ] Check database: subscription created with correct status
- [ ] Verify user account upgraded
- [ ] Test customer portal access
- [ ] Trigger payment failure (use test card 4000000000000341)
- [ ] Verify failure webhook processed correctly

### Level 4: Creative & Domain-Specific Validation

```bash
# PCI compliance check (automated)
npm run test:pci-compliance

# Webhook security audit
npm run test:security -- webhook-verification.test.ts

# Load test: 100 concurrent checkout sessions
npm run test:load -- checkout-load.test.ts
# Expected: < 3s response time at p95

# Idempotency stress test
npm run test:idempotency -- duplicate-webhooks.test.ts
# Simulate same webhook 50 times
# Expected: Processed once, ignored 49 times

# Subscription lifecycle test
npm run test:e2e -- subscription-lifecycle.e2e.ts
# Full flow: subscribe → update → cancel → reactivate

# Payment failure recovery test
npm run test:scenarios -- failed-payment-recovery.test.ts
# Simulate: payment fails → card updated → retry succeeds

# Stripe API version compatibility
npm run test:stripe-api -- api-version.test.ts
# Verify we handle deprecated API responses gracefully
```

**Domain-Specific Checks**:

1. **Financial Accuracy**:
   - [ ] Amounts match exactly (no rounding errors)
   - [ ] Currency codes correct (USD, EUR, etc.)
   - [ ] Refunds processed correctly
   - [ ] Tax calculations if applicable

2. **Security**:
   - [ ] No Stripe keys in client-side code
   - [ ] Webhook signature always verified
   - [ ] PII properly handled (GDPR)
   - [ ] Payment events logged for audit

3. **UX Quality**:
   - [ ] Checkout loads in < 2 seconds
   - [ ] Error messages clear and actionable
   - [ ] Success confirmation immediate
   - [ ] Email receipts delivered promptly

4. **Operational**:
   - [ ] Failed payment alerts configured
   - [ ] Subscription metrics dashboard
   - [ ] Revenue tracking accurate
   - [ ] Customer support has payment tools

---

## Final Validation Checklist

### Technical Validation
- [ ] All 4 validation levels passed
- [ ] Test coverage > 95% for payment logic
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Prisma migrations applied successfully
- [ ] All Stripe API calls wrapped in error handling

### Feature Validation
- [ ] Users can complete checkout flow
- [ ] Webhooks process all event types
- [ ] Subscription status syncs correctly
- [ ] Failed payments handled gracefully
- [ ] Customer portal works
- [ ] Invoice emails sent

### Code Quality Validation
- [ ] Follows existing codebase patterns
- [ ] No Stripe keys hardcoded
- [ ] Comprehensive error handling
- [ ] Idempotency properly implemented
- [ ] Logging covers all payment operations
- [ ] Database indexes created

### Business Validation
- [ ] Revenue tracking accurate
- [ ] Subscription metrics visible
- [ ] Failed payment alerts working
- [ ] Customer support trained
- [ ] Refund process documented
- [ ] Tax compliance verified (if applicable)

### Documentation & Handoff
- [ ] API endpoints documented
- [ ] Webhook events documented
- [ ] Stripe dashboard setup guide
- [ ] Troubleshooting runbook
- [ ] Security review completed
- [ ] mem0 entries for key decisions

---

## Anti-Patterns to Avoid

- ❌ Don't store sensitive card data (PCI violation)
- ❌ Don't verify webhook without signature check (security risk)
- ❌ Don't use prices/amounts without cents conversion
- ❌ Don't create duplicate customers (check existing first)
- ❌ Don't ignore webhook idempotency (data corruption)
- ❌ Don't use express.json() before raw webhook route (breaks verification)
- ❌ Don't hard-code price IDs (use environment variables)
- ❌ Don't skip error handling on Stripe API calls (network failures happen)

---

**Template Used**: `prp_base.md` (Level 2: Specification-Driven / Balanced)
**Framework Synthesis**: BMAD Dev+QA agents + Spec-Kit validation gates + PRPs comprehensive context
**Estimated Total Time**: 3-4 hours (45 min planning + 2.5-3 hours implementation)
**One-Pass Success Probability**: 90% (with proper context, testing, and validation)
**Complexity**: Medium-High (external API integration, webhooks, financial transactions)
