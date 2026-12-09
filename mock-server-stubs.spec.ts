import { test, expect } from '@playwright/test';

// Mock server running on localhost:3000 (json-server)
const MOCK_URL = 'http://localhost:3000';

test.describe('Mock Server with Stubs - Practical Example', () => {
  
  test.beforeAll(async () => {
    // Ensure mock server is running
    console.log('Ensure json-server is running: json-server --watch db.json --port 3000');
  });

  test('Stub: GET all users', async ({ request }) => {
    // Command: curl -X GET http://localhost:3000/users
    // Step 1: Send GET request to retrieve all users from mock server
    const response = await request.get(`${MOCK_URL}/users`);
    // Step 2: Verify response status is 200 (OK)
    expect(response.status()).toBe(200);
    
    // Step 3: Parse JSON response body
    const users = await response.json();
    // Step 4: Verify response is an array
    expect(Array.isArray(users)).toBeTruthy();
    // Step 5: Verify first user has id property
    expect(users[0]).toHaveProperty('id');
    // Step 6: Verify first user has name property
    expect(users[0]).toHaveProperty('name');
  });

  test('Stub: GET user by ID', async ({ request }) => {
    // Command: curl -X GET http://localhost:3000/users/1
    // Step 1: Send GET request to retrieve user with ID 1
    const response = await request.get(`${MOCK_URL}/users/1`);
    // Step 2: Verify response status is 200
    expect(response.status()).toBe(200);
    
    // Step 3: Parse user object from response
    const user = await response.json();
    // Step 4: Verify user ID matches requested ID
    expect(user.id).toBe(1);
  });

  test('Stub: POST create user', async ({ request }) => {
    // Command: curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Test User","email":"test@example.com","role":"admin"}'
    // Step 1: Define new user data object
    const newUser = {
      name: 'Test User',
      email: 'test@example.com',
      role: 'admin'
    };
    
    // Step 2: Send POST request with new user data
    const response = await request.post(`${MOCK_URL}/users`, {
      data: newUser
    });
    
    // Step 3: Verify response status is 201 (Created)
    expect(response.status()).toBe(201);
    // Step 4: Parse created user from response
    const created = await response.json();
    // Step 5: Verify created user has an ID assigned
    expect(created).toHaveProperty('id');
    // Step 6: Verify created user name matches input
    expect(created.name).toBe(newUser.name);
  });

  test('Stub: PUT update user', async ({ request }) => {
    // Command: curl -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d '{"id":1,"name":"Updated Name","email":"updated@example.com"}'
    // Step 1: Define updated user data
    const updated = {
      id: 1,
      name: 'Updated Name',
      email: 'updated@example.com'
    };
    
    // Step 2: Send PUT request to update user with ID 1
    const response = await request.put(`${MOCK_URL}/users/1`, {
      data: updated
    });
    
    // Step 3: Verify response status is 200 (OK)
    expect(response.status()).toBe(200);
    // Step 4: Parse updated user from response
    const result = await response.json();
    // Step 5: Verify name was updated correctly
    expect(result.name).toBe('Updated Name');
  });

  test('Stub: DELETE user', async ({ request }) => {
    // Command: curl -X DELETE http://localhost:3000/users/1
    // Step 1: Send DELETE request to remove user with ID 1
    const response = await request.delete(`${MOCK_URL}/users/1`);
    // Step 2: Verify response status is 200 (OK)
    expect(response.status()).toBe(200);
  });

  test('Stub: Query with filters', async ({ request }) => {
    // Command: curl -X GET "http://localhost:3000/users?role=admin"
    // Step 1: Send GET request with query parameter to filter users by role=admin
    const response = await request.get(`${MOCK_URL}/users?role=admin`);
    // Step 2: Verify response status is 200
    expect(response.status()).toBe(200);
    
    // Step 3: Parse filtered users from response
    const users = await response.json();
    // Step 4: Loop through each user and verify role is admin
    users.forEach((user: any) => {
      expect(user.role).toBe('admin');
    });
  });

  test('Stub: Pagination', async ({ request }) => {
    // Command: curl -X GET "http://localhost:3000/users?_page=1&_limit=5"
    // Step 1: Send GET request with pagination parameters (page 1, limit 5)
    const response = await request.get(`${MOCK_URL}/users?_page=1&_limit=5`);
    // Step 2: Verify response status is 200
    expect(response.status()).toBe(200);
    
    // Step 3: Parse paginated users from response
    const users = await response.json();
    // Step 4: Verify returned users count is within limit
    expect(users.length).toBeLessThanOrEqual(5);
  });

  test('Stub: Sorting', async ({ request }) => {
    // Command: curl -X GET "http://localhost:3000/users?_sort=name&_order=asc"
    // Step 1: Send GET request with sort parameters (sort by name, ascending order)
    const response = await request.get(`${MOCK_URL}/users?_sort=name&_order=asc`);
    // Step 2: Verify response status is 200
    expect(response.status()).toBe(200);
    
    // Step 3: Parse sorted users from response
    const users = await response.json();
    // Step 4: Loop through users and verify they are sorted alphabetically
    for (let i = 0; i < users.length - 1; i++) {
      expect(users[i].name <= users[i + 1].name).toBeTruthy();
    }
  });

  test('Stub: Error handling - 404', async ({ request }) => {
    // Command: curl -X GET http://localhost:3000/users/99999
    // Step 1: Send GET request for non-existent user ID
    const response = await request.get(`${MOCK_URL}/users/99999`);
    // Step 2: Verify response status is 404 (Not Found)
    expect(response.status()).toBe(404);
  });

  test('Stub: Complex nested data', async ({ request }) => {
    // Command: curl -X GET "http://localhost:3000/users?_embed=posts"
    // Step 1: Send GET request with _embed parameter to include related posts
    const response = await request.get(`${MOCK_URL}/users?_embed=posts`);
    // Step 2: Verify response status is 200
    expect(response.status()).toBe(200);
    
    // Step 3: Parse users with embedded posts from response
    const users = await response.json();
    // Step 4: Verify posts are embedded as array if they exist
    if (users.length > 0 && users[0].posts) {
      expect(Array.isArray(users[0].posts)).toBeTruthy();
    }
  });
});

test.describe('MSW Integration Example', () => {
  
  test.beforeEach(async ({ context }) => {
    // Intercept and mock API calls
    await context.route('**/api/users', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: 1, name: 'Mocked User 1', email: 'mock1@test.com' },
          { id: 2, name: 'Mocked User 2', email: 'mock2@test.com' }
        ])
      });
    });
  });

  test('Intercept with custom stub', async ({ page }) => {
    // This test intercepts network requests and returns mocked data (no curl equivalent)
    // Step 1: Navigate to blank page
    await page.goto('about:blank');
    
    // Step 2: Make request that will be intercepted by beforeEach hook
    const response = await page.request.get('http://example.com/api/users');
    // Step 3: Verify mocked response status is 200
    expect(response.status()).toBe(200);
    
    // Step 4: Parse mocked users from response
    const users = await response.json();
    // Step 5: Verify mocked data has 2 users
    expect(users).toHaveLength(2);
    // Step 6: Verify first mocked user name
    expect(users[0].name).toBe('Mocked User 1');
  });
});

test.describe('Dynamic Stub Scenarios', () => {
  
  test('Stub: Simulate slow response', async ({ request }) => {
    // Command: curl -X GET http://localhost:3000/users -w "\nTime: %{time_total}s\n"
    // Step 1: Record start time
    const start = Date.now();
    
    // Step 2: Send GET request with 5 second timeout
    const response = await request.get(`${MOCK_URL}/users`, {
      timeout: 5000
    });
    
    // Step 3: Calculate response duration
    const duration = Date.now() - start;
    // Step 4: Verify response status is 200
    expect(response.status()).toBe(200);
    // Step 5: Log response time for analysis
    console.log(`Response time: ${duration}ms`);
  });

  test('Stub: Conditional response based on headers', async ({ request }) => {
    // Command: curl -X GET http://localhost:3000/users -H "Authorization: Bearer mock-token" -H "X-Custom-Header: test-value"
    // Step 1: Send GET request with custom headers (Authorization and X-Custom-Header)
    const response = await request.get(`${MOCK_URL}/users`, {
      headers: {
        'Authorization': 'Bearer mock-token',
        'X-Custom-Header': 'test-value'
      }
    });
    
    // Step 2: Verify response status is 200 (headers accepted)
    expect(response.status()).toBe(200);
  });

  test('Stub: State management across requests', async ({ request }) => {
    // Command sequence:
    // 1. curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Product A","price":99.99}'
    // 2. curl -X GET http://localhost:3000/products/{id}
    // 3. curl -X PATCH http://localhost:3000/products/{id} -H "Content-Type: application/json" -d '{"price":79.99}'
    // 4. curl -X DELETE http://localhost:3000/products/{id}
    
    // Step 1: Create new product
    const createRes = await request.post(`${MOCK_URL}/products`, {
      data: { name: 'Product A', price: 99.99 }
    });
    // Step 2: Parse created product and extract ID
    const created = await createRes.json();
    
    // Step 3: Read the created product by ID
    const getRes = await request.get(`${MOCK_URL}/products/${created.id}`);
    // Step 4: Verify product was retrieved successfully
    expect(getRes.status()).toBe(200);
    
    // Step 5: Update product price using PATCH
    await request.patch(`${MOCK_URL}/products/${created.id}`, {
      data: { price: 79.99 }
    });
    
    // Step 6: Verify the update by fetching product again
    const verifyRes = await request.get(`${MOCK_URL}/products/${created.id}`);
    // Step 7: Parse updated product
    const updated = await verifyRes.json();
    // Step 8: Verify price was updated correctly
    expect(updated.price).toBe(79.99);
    
    // Step 9: Delete the product
    await request.delete(`${MOCK_URL}/products/${created.id}`);
  });
});
