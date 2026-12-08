import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import TrackList from '@/app/components/TrackList';
import { getYearTracks } from '@/lib/top40-tracks';
import { getYearMetadata } from '@/lib/top40-index';

describe('Top 40 track list', () => {
  it('renders all 2026 tracks with their artwork, links, and details', () => {
    const tracks = getYearTracks(2026);
    expect(tracks).toHaveLength(40);
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<TrackList tracks={tracks ?? []} />);

    const rows = container.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(40);
    expect(rows[0].textContent).toContain('Aperture');
    expect(rows[0].textContent).toContain('Harry Styles');
    expect(rows[0].textContent).toContain('Kiss All The Time. Disco, Occasionally.');
    expect(rows[0].textContent).toContain('2026');
    expect(rows[0].textContent).toContain('Pop');
    expect(rows[0].textContent).toContain('English');
    expect(rows[0].querySelector('img')?.getAttribute('alt')).toBe('Kiss All The Time. Disco, Occasionally. cover');
    expect(rows[0].querySelector('a')?.getAttribute('href')).toBe(tracks?.[0].trackUrl);
    expect(rows[39].textContent).toContain('Now We Can Sing');
    expect(rows[39].textContent).toContain('Instrumental');
  });

  it('renders all 2025 tracks in playlist order with catalog details and researched languages', () => {
    const tracks = getYearTracks(2025);
    expect(tracks).toHaveLength(40);
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<TrackList tracks={tracks ?? []} />);

    const rows = container.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(40);
    expect(Array.from(rows, row => row.querySelector('td')?.textContent))
      .toEqual(Array.from({ length: 40 }, (_, index) => String(index + 1)));
    expect(rows[0].textContent).toContain('Gratitude (feat. Marty Longstaff) [anamē PM Mix]');
    expect(rows[0].textContent).toContain('Above & Beyond & anamē');
    expect(rows[0].textContent).toContain('Gratitude (feat. Marty Longstaff) [anamē Mixes]');
    expect(rows[0].textContent).toContain('2022');
    expect(rows[0].textContent).toContain('Dance');
    expect(rows[0].querySelector('a')).toHaveAttribute('href', tracks?.[0].trackUrl);
    expect(rows[0].querySelector('img')).toHaveAttribute(
      'alt', 'Gratitude (feat. Marty Longstaff) [anamē Mixes] cover'
    );
    expect(rows[7].textContent).toContain('Spanish');
    expect(rows[8].textContent).toContain('French');
    expect(rows[17].textContent).toContain('Instrumental');
    expect(rows[27].textContent).toContain('English / Korean');
    expect(rows[28].textContent).toContain('Japanese / English');
    expect(rows[30].textContent).toContain('English / Portuguese');
    expect(rows[35].textContent).toContain('Delirious');
    expect(rows[35].textContent).toContain('English');
    expect(rows[39].textContent).toContain('We Didn’t Know We Were Ready');
  });

  it('keeps years without a track file unchanged', () => {
    expect(getYearTracks(2024)).toBeNull();
    expect(getYearMetadata(2024)?.playlists?.spotify?.embed).toBeTruthy();
    expect(getYearMetadata(2026)?.playlists?.spotify?.embed).toBeUndefined();
    expect(getYearMetadata(2026)?.playlists?.spotify?.url).toBeTruthy();
  });
});
