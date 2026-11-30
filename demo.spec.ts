import { test, expect } from '@playwright/test';
import { ProductsResponseSchema, ProductsResponse } from '../practice/schemas/product.schema';

const MOCK_URL = 'http://localhost:4000/Powertools';

test('validate mock server response at localhost:4000/Powertools', async ({ request }) => {
  const response = await request.get(MOCK_URL);

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const body: ProductsResponse = await response.json();

  // Schema & data-type check
  const parsed = ProductsResponseSchema.safeParse(body);
  expect(parsed.success, JSON.stringify(parsed.error?.format(), null, 2)).toBe(true);

  // Pagination & count checks
  expect(body.current_page).toBe(1);
  expect(body.from).toBe(1);
  expect(body.last_page).toBe(1);
  expect(body.per_page).toBe(9);
  expect(body.to).toBe(8);
  expect(body.total).toBe(8);
  expect(body.data).toHaveLength(8);

  // Validate first product - Sheet Sander
  expect(body.data[0]).toMatchObject({
    id: '01M83T56XWB0BNBGHNDXK0CZ34',
    name: 'Sheet Sander',
    price: 58.48,
    co2_rating: 'E',
    in_stock: true,
    category: { name: 'Sander', slug: 'sander' },
    brand: { name: 'ForgeFlex Tools' }
  });

  // Validate second product - Belt Sander
  expect(body.data[1]).toMatchObject({
    id: '01M83T56XYX2CK9T6EBKDK00KA',
    name: 'Belt Sander',
    price: 73.59,
    co2_rating: 'E',
    in_stock: true,
    category: { name: 'Sander', slug: 'sander' },
    brand: { name: 'MightyCraft Hardware' }
  });

  // Validate third product - Random Orbit Sander
  expect(body.data[2]).toMatchObject({
    id: '01M83T56Y32RD6SEFRARX385ZH',
    name: 'Random Orbit Sander',
    price: 100.79,
    co2_rating: 'E',
    in_stock: true,
    category: { name: 'Sander', slug: 'sander' },
    brand: { name: 'ForgeFlex Tools' }
  });

  // Validate fourth product - Circular Saw
  expect(body.data[3]).toMatchObject({
    id: '01M83T56Y18SP7Y9SZBK3WAFJ1',
    name: 'Circular Saw',
    price: 80.19,
    co2_rating: 'D',
    in_stock: true,
    category: { name: 'Saw', slug: 'saw' },
    brand: { name: 'ForgeFlex Tools' }
  });

  // Validate fifth product - Cordless Drill 20V
  expect(body.data[4]).toMatchObject({
    id: '01M83T56Y6WDVXGVM0HY1ZMQSS',
    name: 'Cordless Drill 20V',
    price: 125.23,
    co2_rating: 'E',
    in_stock: true,
    category: { name: 'Drill', slug: 'drill' },
    brand: { name: 'ForgeFlex Tools' }
  });

  // Validate sixth product - Cordless Drill 24V
  expect(body.data[5]).toMatchObject({
    id: '01M83T56Y8E1YF1Q3825CY87GC',
    name: 'Cordless Drill 24V',
    price: 66.54,
    co2_rating: 'E',
    in_stock: true,
    category: { name: 'Drill', slug: 'drill' },
    brand: { name: 'ForgeFlex Tools' }
  });

  // Validate seventh product - Cordless Drill 18V
  expect(body.data[6]).toMatchObject({
    id: '01M83T56YA2707K48F9E46NVDS',
    name: 'Cordless Drill 18V',
    price: 119.24,
    co2_rating: 'E',
    in_stock: true,
    category: { name: 'Drill', slug: 'drill' },
    brand: { name: 'ForgeFlex Tools' }
  });

  // Validate eighth product - Cordless Drill 12V
  expect(body.data[7]).toMatchObject({
    id: '01M83T56YCC02BGE8CAJBVK0PN',
    name: 'Cordless Drill 12V',
    price: 46.5,
    co2_rating: 'E',
    in_stock: true,
    category: { name: 'Drill', slug: 'drill' },
    brand: { name: 'MightyCraft Hardware' }
  });
});