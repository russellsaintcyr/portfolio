import { expect, test } from '@playwright/test';

for (const playlist of [
  { year: 2026, album: 'Kiss All The Time. Disco, Occasionally.', artist: 'Harry Styles', releaseYear: '2026', genre: 'Pop' },
  { year: 2025, album: 'Gratitude (feat. Marty Longstaff) [anamē Mixes]', artist: 'Above & Beyond & anamē', releaseYear: '2022', genre: 'Dance' },
]) {
  test(`${playlist.year} track details fit mobile and tablet layouts and retain desktop columns`, async ({ page }) => {
    await page.goto(`/top40/${playlist.year}`);
    const region = page.getByRole('region', { name: 'Top 40 tracks' });
    await expect(region.locator('tbody tr')).toHaveCount(40);
    const firstRow = region.locator('tbody tr').first();
    const songCell = firstRow.locator('td').nth(1);

    for (const width of [320, 375, 768, 1023]) {
      await page.setViewportSize({ width, height: 900 });
      const album = songCell.getByText(playlist.album, { exact: true });
      await expect(album).toBeVisible();
      await expect(songCell.getByText(`${playlist.releaseYear} · ${playlist.genre} · English`)).toBeVisible();
      await expect(region.getByRole('columnheader', { name: 'Album' })).toBeHidden();
      expect(await region.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);

      const coverBox = await songCell.getByRole('img').boundingBox();
      const albumBox = await album.boundingBox();
      const artistBox = await songCell.getByText(playlist.artist, { exact: true }).boundingBox();
      expect(coverBox && albumBox && artistBox).toBeTruthy();
      if (!coverBox || !albumBox || !artistBox) throw new Error('Missing track details');
      expect(albumBox.x).toBeGreaterThanOrEqual(coverBox.x + coverBox.width);
      expect(albumBox.y).toBeGreaterThanOrEqual(artistBox.y + artistBox.height);
    }

    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(region.getByRole('columnheader', { name: 'Album' })).toBeVisible();
    await expect(firstRow.locator('td').nth(2)).toHaveText(playlist.album);
    await expect(firstRow.locator('td').nth(3)).toHaveText(playlist.releaseYear);
    await expect(firstRow.locator('td').nth(4)).toHaveText(playlist.genre);
    await expect(firstRow.locator('td').nth(5)).toHaveText('English');
  });
}
