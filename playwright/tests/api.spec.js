const { test, expect } = require('@playwright/test');

test.describe('API contract', () => {
  test('GET user returns expected schema', async ({ request }) => {
    const res = await request.get('https://jsonplaceholder.typicode.com/users/1');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ id: 1, name: expect.any(String), email: expect.stringContaining('@') });
  });
  test('GET missing user returns 404', async ({ request }) => {
    const res = await request.get('https://jsonplaceholder.typicode.com/users/9999');
    expect(res.status()).toBe(404);
  });
});
