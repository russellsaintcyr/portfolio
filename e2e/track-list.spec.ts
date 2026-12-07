import { expect, test } from '@playwright/test';

test('track details fit mobile and tablet layouts and retain desktop columns', async ({ page }) => {
  await page.goto('/top40/2026');
  const region = page.getByRole('region', { name: 'Top 40 tracks' });
  const firstRow = region.locator('tbody tr').first();
  const songCell = firstRow.locator('td').nth(1);

  for (const width of [320, 375, 768, 1023]) {
    await page.setViewportSize({ width, height: 900 });
    const album = songCell.getByText('Kiss All The Time. Disco, Occasionally.', { exact: true });
    await expect(album).toBeVisible();
    await expect(songCell.getByText('2026 · Pop · English')).toBeVisible();
    await expect(region.getByRole('columnheader', { name: 'Album' })).toBeHidden();
    expect(await region.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);

    const coverBox = await songCell.getByRole('img').boundingBox();
    const albumBox = await album.boundingBox();
    const artistBox = await songCell.getByText('Harry Styles').boundingBox();
    expect(coverBox && albumBox && artistBox).toBeTruthy();
    if (!coverBox || !albumBox || !artistBox) throw new Error('Missing track details');
    expect(albumBox.x).toBeGreaterThanOrEqual(coverBox.x + coverBox.width);
    expect(albumBox.y).toBeGreaterThanOrEqual(artistBox.y + artistBox.height);
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(region.getByRole('columnheader', { name: 'Album' })).toBeVisible();
  await expect(firstRow.locator('td').nth(2)).toHaveText('Kiss All The Time. Disco, Occasionally.');
  await expect(firstRow.locator('td').nth(3)).toHaveText('2026');
  await expect(firstRow.locator('td').nth(4)).toHaveText('Pop');
  await expect(firstRow.locator('td').nth(5)).toHaveText('English');
});
