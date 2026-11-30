async function globalTeardown() {
  const server = require('./mock-server');
  server.close();
}

export default globalTeardown;
