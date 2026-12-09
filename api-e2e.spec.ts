import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API E2E Testing - JSONPlaceholder', () => {
  
  test('GET - Retrieve all posts', async ({ request }) => {
    // Send GET request to retrieve all posts from the API
    const response = await request.get(`${BASE_URL}/posts`);
    // Verify the response status code is 200 (OK)
    expect(response.status()).toBe(200);
    // Parse the JSON response body
    const posts = await response.json();
    // Verify that posts array is not empty
    expect(posts.length).toBeGreaterThan(0);
    // Verify first post has userId property
    expect(posts[0]).toHaveProperty('userId');
    // Verify first post has id property
    expect(posts[0]).toHaveProperty('id');
    // Verify first post has title property
    expect(posts[0]).toHaveProperty('title');
    // Verify first post has body property
    expect(posts[0]).toHaveProperty('body');
  });

  test('GET - Retrieve single post by ID', async ({ request }) => {
    // Send GET request to retrieve post with ID 1
    const response = await request.get(`${BASE_URL}/posts/1`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse response body to JSON
    const post = await response.json();
    // Verify post ID is 1
    expect(post.id).toBe(1);
    // Verify post userId is 1
    expect(post.userId).toBe(1);
    // Verify post has a title
    expect(post.title).toBeTruthy();
    // Verify post has a body
    expect(post.body).toBeTruthy();
  });

  test('POST - Create new post', async ({ request }) => {
    // Define new post data object
    const newPost = {
      title: 'Test Post',
      body: 'This is a test post body',
      userId: 1
    };
    
    // Send POST request with new post data
    const response = await request.post(`${BASE_URL}/posts`, {
      data: newPost
    });
    
    // Verify response status is 201 (Created)
    expect(response.status()).toBe(201);
    // Parse created post from response
    const createdPost = await response.json();
    // Verify created post title matches input
    expect(createdPost.title).toBe(newPost.title);
    // Verify created post body matches input
    expect(createdPost.body).toBe(newPost.body);
    // Verify created post userId matches input
    expect(createdPost.userId).toBe(newPost.userId);
    // Verify created post has an ID assigned
    expect(createdPost.id).toBeDefined();
  });

  test('PUT - Update existing post', async ({ request }) => {
    // Define updated post data
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated body content',
      userId: 1
    };
    
    // Send PUT request to update post with ID 1
    const response = await request.put(`${BASE_URL}/posts/1`, {
      data: updatedPost
    });
    
    // Verify response status is 200 (OK)
    expect(response.status()).toBe(200);
    // Parse updated post from response
    const result = await response.json();
    // Verify title was updated
    expect(result.title).toBe(updatedPost.title);
    // Verify body was updated
    expect(result.body).toBe(updatedPost.body);
  });

  test('PATCH - Partially update post', async ({ request }) => {
    // Define partial update data (only title)
    const partialUpdate = {
      title: 'Patched Title'
    };
    
    // Send PATCH request to partially update post
    const response = await request.patch(`${BASE_URL}/posts/1`, {
      data: partialUpdate
    });
    
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse patched post from response
    const result = await response.json();
    // Verify only title was updated
    expect(result.title).toBe(partialUpdate.title);
  });

  test('DELETE - Remove post', async ({ request }) => {
    // Send DELETE request to remove post with ID 1
    const response = await request.delete(`${BASE_URL}/posts/1`);
    // Verify response status is 200 (OK)
    expect(response.status()).toBe(200);
  });

  test('GET - Retrieve comments for a post', async ({ request }) => {
    // Send GET request to retrieve comments for post ID 1
    const response = await request.get(`${BASE_URL}/posts/1/comments`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse comments array from response
    const comments = await response.json();
    // Verify comments array is not empty
    expect(comments.length).toBeGreaterThan(0);
    // Verify first comment has postId property
    expect(comments[0]).toHaveProperty('postId');
    // Verify first comment has id property
    expect(comments[0]).toHaveProperty('id');
    // Verify first comment has name property
    expect(comments[0]).toHaveProperty('name');
    // Verify first comment has email property
    expect(comments[0]).toHaveProperty('email');
    // Verify first comment has body property
    expect(comments[0]).toHaveProperty('body');
  });

  test('GET - Filter posts by userId', async ({ request }) => {
    // Send GET request with query parameter to filter posts by userId=1
    const response = await request.get(`${BASE_URL}/posts?userId=1`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse filtered posts from response
    const posts = await response.json();
    // Verify filtered posts array is not empty
    expect(posts.length).toBeGreaterThan(0);
    // Loop through each post and verify userId is 1
    posts.forEach((post: any) => {
      expect(post.userId).toBe(1);
    });
  });

  test('GET - Retrieve all users', async ({ request }) => {
    // Send GET request to retrieve all users
    const response = await request.get(`${BASE_URL}/users`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse users array from response
    const users = await response.json();
    // Verify users array is not empty
    expect(users.length).toBeGreaterThan(0);
    // Verify first user has id property
    expect(users[0]).toHaveProperty('id');
    // Verify first user has name property
    expect(users[0]).toHaveProperty('name');
    // Verify first user has email property
    expect(users[0]).toHaveProperty('email');
    // Verify first user has address property
    expect(users[0]).toHaveProperty('address');
  });

  test('GET - Retrieve single user with nested data', async ({ request }) => {
    // Send GET request to retrieve user with ID 1
    const response = await request.get(`${BASE_URL}/users/1`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse user object from response
    const user = await response.json();
    // Verify user ID is 1
    expect(user.id).toBe(1);
    // Verify user address has street property
    expect(user.address).toHaveProperty('street');
    // Verify user address has city property
    expect(user.address).toHaveProperty('city');
    // Verify user address geo has lat property
    expect(user.address.geo).toHaveProperty('lat');
    // Verify user address geo has lng property
    expect(user.address.geo).toHaveProperty('lng');
    // Verify user company has name property
    expect(user.company).toHaveProperty('name');
  });

  test('GET - Retrieve albums', async ({ request }) => {
    // Send GET request to retrieve all albums
    const response = await request.get(`${BASE_URL}/albums`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse albums array from response
    const albums = await response.json();
    // Verify albums array is not empty
    expect(albums.length).toBeGreaterThan(0);
    // Verify first album has userId property
    expect(albums[0]).toHaveProperty('userId');
    // Verify first album has id property
    expect(albums[0]).toHaveProperty('id');
    // Verify first album has title property
    expect(albums[0]).toHaveProperty('title');
  });

  test('GET - Retrieve photos from album', async ({ request }) => {
    // Send GET request to retrieve photos from album ID 1
    const response = await request.get(`${BASE_URL}/albums/1/photos`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse photos array from response
    const photos = await response.json();
    // Verify photos array is not empty
    expect(photos.length).toBeGreaterThan(0);
    // Verify first photo has albumId property
    expect(photos[0]).toHaveProperty('albumId');
    // Verify first photo has id property
    expect(photos[0]).toHaveProperty('id');
    // Verify first photo has title property
    expect(photos[0]).toHaveProperty('title');
    // Verify first photo has url property
    expect(photos[0]).toHaveProperty('url');
    // Verify first photo has thumbnailUrl property
    expect(photos[0]).toHaveProperty('thumbnailUrl');
  });

  test('GET - Retrieve todos', async ({ request }) => {
    // Send GET request to retrieve all todos
    const response = await request.get(`${BASE_URL}/todos`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse todos array from response
    const todos = await response.json();
    // Verify todos array is not empty
    expect(todos.length).toBeGreaterThan(0);
    // Verify first todo has userId property
    expect(todos[0]).toHaveProperty('userId');
    // Verify first todo has id property
    expect(todos[0]).toHaveProperty('id');
    // Verify first todo has title property
    expect(todos[0]).toHaveProperty('title');
    // Verify first todo has completed property
    expect(todos[0]).toHaveProperty('completed');
    // Verify completed property is boolean type
    expect(typeof todos[0].completed).toBe('boolean');
  });

  test('GET - Filter todos by completion status', async ({ request }) => {
    // Send GET request with query parameter to filter completed todos
    const response = await request.get(`${BASE_URL}/todos?completed=true`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Parse filtered todos from response
    const todos = await response.json();
    // Verify filtered todos array is not empty
    expect(todos.length).toBeGreaterThan(0);
    // Loop through each todo and verify completed is true
    todos.forEach((todo: any) => {
      expect(todo.completed).toBe(true);
    });
  });

  test('GET - Invalid endpoint returns 404', async ({ request }) => {
    // Send GET request to invalid endpoint
    const response = await request.get(`${BASE_URL}/invalid-endpoint`);
    // Verify response status is 404 (Not Found)
    expect(response.status()).toBe(404);
  });

  test('POST - Create comment', async ({ request }) => {
    // Define new comment data object
    const newComment = {
      postId: 1,
      name: 'Test Comment',
      email: 'test@example.com',
      body: 'This is a test comment'
    };
    
    // Send POST request to create new comment
    const response = await request.post(`${BASE_URL}/comments`, {
      data: newComment
    });
    
    // Verify response status is 201 (Created)
    expect(response.status()).toBe(201);
    // Parse created comment from response
    const createdComment = await response.json();
    // Verify created comment name matches input
    expect(createdComment.name).toBe(newComment.name);
    // Verify created comment email matches input
    expect(createdComment.email).toBe(newComment.email);
    // Verify created comment body matches input
    expect(createdComment.body).toBe(newComment.body);
  });

  test('Verify response headers', async ({ request }) => {
    // Send GET request to retrieve post with ID 1
    const response = await request.get(`${BASE_URL}/posts/1`);
    // Verify response status is 200
    expect(response.status()).toBe(200);
    // Verify content-type header contains application/json
    expect(response.headers()['content-type']).toContain('application/json');
  });

  test('JSONPlaceholder simulates writes without persisting posts', async ({ request }) => {
    // CREATE - Define new post data
    const newPost = {
      title: 'E2E Test Post',
      body: 'E2E test body',
      userId: 1
    };
    // Send POST request to create new post
    const createResponse = await request.post(`${BASE_URL}/posts`, { data: newPost });
    // Verify creation was successful (201)
    expect(createResponse.status()).toBe(201);
    // Parse created post and extract ID
    const created = await createResponse.json();
    const postId = created.id;
    expect(postId).toBeDefined();
    
    // JSONPlaceholder returns simulated writes without persisting them.
    const readResponse = await request.get(`${BASE_URL}/posts/${postId}`);
    expect(readResponse.status()).toBe(404);
    
    // Updates to the simulated post also return 404 because it was not persisted.
    const updateResponse = await request.put(`${BASE_URL}/posts/${postId}`, {
      data: { ...newPost, title: 'Updated E2E Title' }
    });
    expect(updateResponse.status()).toBe(404);
    
    // DELETE - Send DELETE request to remove the post
    const deleteResponse = await request.delete(`${BASE_URL}/posts/${postId}`);
    // Verify deletion was successful (200)
    expect(deleteResponse.status()).toBe(200);
  });
});
