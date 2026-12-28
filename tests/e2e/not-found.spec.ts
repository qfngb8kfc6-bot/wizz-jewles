import { expect, test } from './fixtures';

test.describe('not found', () => {
  test('an unknown piece URL returns a real 404 with the not-found page', async ({ page }) => {
    const response = await page.goto('/collection/not-a-real-piece');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Lost in space');
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  });

  test('real pieces and the collection page still return 200', async ({ page, request }) => {
    for (const path of ['/collection', '/collection/iced-fang-grillz', '/collection/amethyst-pave-dome-ring']) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    await page.goto('/collection/iced-fang-grillz');
    await expect(page.getByRole('heading', { level: 1, name: 'Iced Fang Grillz' })).toBeVisible();
  });

  test('any unknown URL returns 404', async ({ request }) => {
    expect((await request.get('/does-not-exist')).status()).toBe(404);
  });
});
