const express = require('express');
const app = express();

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

const server = app.listen(4000);
module.exports = server;
