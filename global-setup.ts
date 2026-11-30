let server;

async function globalSetup() {
  server = require('./mock-server');
  await new Promise(resolve => setTimeout(resolve, 1000));
}

export default globalSetup;
