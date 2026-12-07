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

  it('keeps older years without a track file and preserves their Spotify embeds', () => {
    expect(getYearTracks(2025)).toBeNull();
    expect(getYearMetadata(2025)?.playlists?.spotify?.embed).toBeTruthy();
    expect(getYearMetadata(2026)?.playlists?.spotify?.embed).toBeUndefined();
    expect(getYearMetadata(2026)?.playlists?.spotify?.url).toBeTruthy();
  });
});
