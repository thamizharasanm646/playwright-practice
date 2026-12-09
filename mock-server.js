const express = require('express');
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: 'Alice Admin', email: 'alice@example.com', role: 'admin' },
  { id: 2, name: 'Bob User', email: 'bob@example.com', role: 'user' },
  { id: 3, name: 'Carol Admin', email: 'carol@example.com', role: 'admin' },
  { id: 4, name: 'David User', email: 'david@example.com', role: 'user' },
  { id: 5, name: 'Eve Admin', email: 'eve@example.com', role: 'admin' },
  { id: 6, name: 'Frank User', email: 'frank@example.com', role: 'user' }
];
let nextUserId = 7;

let products = [];
let nextProductId = 1;

const posts = [
  { id: 1, userId: 1, title: 'Welcome', body: 'Welcome to the mock API.' },
  { id: 2, userId: 3, title: 'Updates', body: 'Mock API updates.' }
];

app.get('/users', async (req, res) => {
  const delayMs = Number(req.query.delay);
  if (Number.isFinite(delayMs) && delayMs > 0) {
    await new Promise(resolve => setTimeout(resolve, delayMs));
  }

  const authorization = req.get('Authorization');
  const customHeader = req.get('X-Custom-Header');
  if ((authorization || customHeader) &&
      (authorization !== 'Bearer mock-token' || customHeader !== 'test-value')) {
    return res.status(401).json({ error: 'Invalid stub credentials' });
  }

  let result = users.filter(user =>
    Object.keys(req.query).every(key =>
      key.startsWith('_') || key === 'delay' || user[key] === req.query[key]
    )
  );

  if (req.query._sort === 'name') {
    result = [...result].sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    if (req.query._order === 'desc') {
      result.reverse();
    }
  }

  const limit = Number(req.query._limit);
  if (Number.isInteger(limit) && limit > 0) {
    const page = Math.max(Number(req.query._page) || 1, 1);
    result = result.slice((page - 1) * limit, page * limit);
  }

  if (req.query._embed === 'posts') {
    result = result.map(user => ({
      ...user,
      posts: posts.filter(post => post.userId === user.id)
    }));
  }

  res.json(result);
});

app.get('/users/:id', (req, res) => {
  const user = users.find(item => item.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({});
  }
  res.json(user);
});

app.post('/users', (req, res) => {
  const user = { ...req.body, id: nextUserId++ };
  users.push(user);
  res.status(201).json(user);
});

app.put('/users/:id', (req, res) => {
  const index = users.findIndex(user => user.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({});
  }
  users[index] = { ...req.body, id: Number(req.params.id) };
  res.json(users[index]);
});

app.delete('/users/:id', (req, res) => {
  const index = users.findIndex(user => user.id === Number(req.params.id));
  if (index !== -1) {
    users.splice(index, 1);
  }
  res.json({});
});

app.get('/products/:id', (req, res) => {
  const product = products.find(item => item.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({});
  }
  res.json(product);
});

app.post('/products', (req, res) => {
  const product = { ...req.body, id: nextProductId++ };
  products.push(product);
  res.status(201).json(product);
});

app.patch('/products/:id', (req, res) => {
  const product = products.find(item => item.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({});
  }
  Object.assign(product, req.body);
  res.json(product);
});

app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({});
  }
  products.splice(index, 1);
  res.json({});
});

app.get('/Powertools', (req, res) => {
  res.json({
    current_page: 1,
    from: 1,
    last_page: 1,
    per_page: 9,
    to: 8,
    total: 8,
    data: [
      { id: '01M83T56XWB0BNBGHNDXK0CZ34', name: 'Sheet Sander', price: 58.48, co2_rating: 'E', in_stock: true, category: { name: 'Sander', slug: 'sander' }, brand: { name: 'ForgeFlex Tools' } },
      { id: '01M83T56XYX2CK9T6EBKDK00KA', name: 'Belt Sander', price: 73.59, co2_rating: 'E', in_stock: true, category: { name: 'Sander', slug: 'sander' }, brand: { name: 'MightyCraft Hardware' } },
      { id: '01M83T56Y32RD6SEFRARX385ZH', name: 'Random Orbit Sander', price: 100.79, co2_rating: 'E', in_stock: true, category: { name: 'Sander', slug: 'sander' }, brand: { name: 'ForgeFlex Tools' } },
      { id: '01M83T56Y18SP7Y9SZBK3WAFJ1', name: 'Circular Saw', price: 80.19, co2_rating: 'D', in_stock: true, category: { name: 'Saw', slug: 'saw' }, brand: { name: 'ForgeFlex Tools' } },
      { id: '01M83T56Y6WDVXGVM0HY1ZMQSS', name: 'Cordless Drill 20V', price: 125.23, co2_rating: 'E', in_stock: true, category: { name: 'Drill', slug: 'drill' }, brand: { name: 'ForgeFlex Tools' } },
      { id: '01M83T56Y8E1YF1Q3825CY87GC', name: 'Cordless Drill 24V', price: 66.54, co2_rating: 'E', in_stock: true, category: { name: 'Drill', slug: 'drill' }, brand: { name: 'ForgeFlex Tools' } },
      { id: '01M83T56YA2707K48F9E46NVDS', name: 'Cordless Drill 18V', price: 119.24, co2_rating: 'E', in_stock: true, category: { name: 'Drill', slug: 'drill' }, brand: { name: 'ForgeFlex Tools' } },
      { id: '01M83T56YCC02BGE8CAJBVK0PN', name: 'Cordless Drill 12V', price: 46.5, co2_rating: 'E', in_stock: true, category: { name: 'Drill', slug: 'drill' }, brand: { name: 'MightyCraft Hardware' } }
    ]
  });
});

const server = app.listen(4000, '127.0.0.1');
module.exports = server;
