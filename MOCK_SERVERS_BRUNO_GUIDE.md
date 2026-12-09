# Mock Servers & Stubs with Bruno - Complete Guide

## 1. What is a Mock Server?

A **mock server** simulates a real API by returning predefined responses without hitting actual backend services.

### Why Use Mock Servers?
- **Backend not ready**: Frontend can develop independently
- **Faster tests**: No network latency or database calls
- **Controlled scenarios**: Test edge cases (errors, timeouts, specific data)
- **Isolation**: Tests don't depend on external services
- **Cost reduction**: No API rate limits or charges

---

## 2. How Mock Servers Work

```
Client Request → Mock Server → Predefined Response (Stub)
     ↓
No real backend involved
```

### Key Concepts:
- **Stub**: Predefined response for a specific request
- **Matcher**: Rules to match incoming requests (URL, method, headers)
- **Response**: What the mock returns (status, body, headers)

---

## 3. Bruno Overview

**Bruno** is an open-source API client (alternative to Postman) that stores collections as files in your repository.

### Key Features:
- Git-friendly (plain text files)
- No cloud sync required
- Scripting support (JavaScript)
- Environment variables
- Collection runner for automation

---

## 4. Setting Up Mock Server with JSON Server

### Install JSON Server
```bash
npm install -g json-server
```

### Create Mock Data (db.json)
```json
{
  "users": [
    { "id": 1, "name": "John Doe", "email": "john@example.com" },
    { "id": 2, "name": "Jane Smith", "email": "jane@example.com" }
  ],
  "products": [
    { "id": 1, "name": "Laptop", "price": 999.99, "stock": 50 },
    { "id": 2, "name": "Mouse", "price": 29.99, "stock": 200 }
  ],
  "orders": []
}
```

### Start Mock Server
```bash
json-server --watch db.json --port 3000
```

**Available Endpoints:**
- GET    /users
- GET    /users/1
- POST   /users
- PUT    /users/1
- PATCH  /users/1
- DELETE /users/1

---

## 5. Bruno Collection Structure

```
my-api-collection/
├── bruno.json              # Collection config
├── environments/
│   ├── local.bru          # Local environment
│   └── mock.bru           # Mock server environment
└── requests/
    ├── get-users.bru
    ├── create-user.bru
    └── update-user.bru
```

---

## 6. Creating Bruno Requests with Stubs

### Environment Setup (environments/mock.bru)
```
vars {
  baseUrl: http://localhost:3000
  authToken: mock-token-12345
}
```

### GET Request (requests/get-users.bru)
```
meta {
  name: Get All Users
  type: http
  seq: 1
}

get {
  url: {{baseUrl}}/users
  body: none
  auth: none
}

headers {
  Content-Type: application/json
}

tests {
  test("Status is 200", function() {
    expect(res.status).to.equal(200);
  });
  
  test("Response is array", function() {
    expect(res.body).to.be.an('array');
  });
  
  test("Users have required fields", function() {
    expect(res.body[0]).to.have.property('id');
    expect(res.body[0]).to.have.property('name');
    expect(res.body[0]).to.have.property('email');
  });
}
```

### POST Request (requests/create-user.bru)
```
meta {
  name: Create User
  type: http
  seq: 2
}

post {
  url: {{baseUrl}}/users
  body: json
  auth: none
}

headers {
  Content-Type: application/json
}

body:json {
  {
    "name": "Alice Johnson",
    "email": "alice@example.com"
  }
}

tests {
  test("Status is 201", function() {
    expect(res.status).to.equal(201);
  });
  
  test("User created with ID", function() {
    expect(res.body).to.have.property('id');
    expect(res.body.name).to.equal('Alice Johnson');
  });
  
  // Save ID for next request
  bru.setVar("userId", res.body.id);
}
```

### PUT Request (requests/update-user.bru)
```
meta {
  name: Update User
  type: http
  seq: 3
}

put {
  url: {{baseUrl}}/users/{{userId}}
  body: json
  auth: none
}

body:json {
  {
    "name": "Alice Updated",
    "email": "alice.updated@example.com"
  }
}

tests {
  test("Status is 200", function() {
    expect(res.status).to.equal(200);
  });
  
  test("User updated", function() {
    expect(res.body.name).to.equal('Alice Updated');
  });
}
```

---

## 7. Advanced Stubbing with MSW (Mock Service Worker)

### Install MSW
```bash
npm install msw --save-dev
```

### Create Mock Handlers (mocks/handlers.ts)
```typescript
import { http, HttpResponse } from 'msw';

export const handlers = [
  // GET /api/users
  http.get('http://localhost:3000/api/users', () => {
    return HttpResponse.json([
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ]);
  }),

  // POST /api/users
  http.post('http://localhost:3000/api/users', async ({ request }) => {
    const newUser = await request.json();
    return HttpResponse.json(
      { id: 3, ...newUser },
      { status: 201 }
    );
  }),

  // Error scenario
  http.get('http://localhost:3000/api/error', () => {
    return HttpResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }),

  // Delayed response
  http.get('http://localhost:3000/api/slow', async () => {
    await new Promise(resolve => setTimeout(resolve, 3000));
    return HttpResponse.json({ message: 'Slow response' });
  })
];
```

### Setup MSW Server (mocks/server.ts)
```typescript
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
```

### Use in Tests (tests/api.test.ts)
```typescript
import { test, expect, beforeAll, afterAll, afterEach } from '@playwright/test';
import { server } from '../mocks/server';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('fetch users from mock server', async ({ request }) => {
  const response = await request.get('http://localhost:3000/api/users');
  expect(response.status()).toBe(200);
  
  const users = await response.json();
  expect(users).toHaveLength(2);
  expect(users[0].name).toBe('John Doe');
});

test('handle error scenario', async ({ request }) => {
  const response = await request.get('http://localhost:3000/api/error');
  expect(response.status()).toBe(500);
  
  const error = await response.json();
  expect(error.error).toBe('Internal Server Error');
});
```

---

## 8. Bruno CLI Automation

### Install Bruno CLI
```bash
npm install -g @usebruno/cli
```

### Run Collection
```bash
# Run all requests
bru run --env mock

# Run specific folder
bru run requests/users --env mock

# Run with output
bru run --env mock --output results.json

# Run with reporter
bru run --env mock --reporter html
```

### CI/CD Integration (GitHub Actions)
```yaml
name: API Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Start mock server
        run: |
          npm install -g json-server
          json-server --watch db.json --port 3000 &
          sleep 5
      
      - name: Run Bruno tests
        run: bru run --env mock
```

---

## 9. Dynamic Stubs with WireMock

### Install WireMock
```bash
npm install -g wiremock
```

### Create Stub Mapping (mappings/get-user.json)
```json
{
  "request": {
    "method": "GET",
    "urlPattern": "/api/users/([0-9]+)"
  },
  "response": {
    "status": 200,
    "jsonBody": {
      "id": "{{request.pathSegments.[2]}}",
      "name": "Mock User",
      "email": "mock@example.com"
    },
    "headers": {
      "Content-Type": "application/json"
    }
  }
}
```

### Start WireMock
```bash
wiremock --port 8080 --root-dir .
```

---

## 10. Best Practices

### ✅ DO:
- Keep stubs simple and focused
- Version control your mock data
- Use realistic data structures
- Test both success and error scenarios
- Document stub behavior
- Use environment variables for URLs

### ❌ DON'T:
- Over-complicate stubs with business logic
- Use production data in mocks
- Forget to test error cases
- Hard-code URLs in tests
- Skip validation of mock responses

---

## 11. Quick Reference Commands

```bash
# JSON Server
json-server --watch db.json --port 3000

# Bruno CLI
bru run --env mock
bru run requests/users --env local

# MSW
npx msw init public/ --save

# WireMock
wiremock --port 8080 --verbose
```

---

## Summary

**Mock Servers** = Fake APIs that return predefined responses  
**Stubs** = The predefined responses themselves  
**Bruno** = Git-friendly API client for testing and automation  

This approach enables:
- Independent frontend/backend development
- Faster, more reliable tests
- Easy CI/CD integration
- Better test coverage of edge cases
