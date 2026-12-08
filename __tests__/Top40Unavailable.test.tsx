import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Top40 from '@/app/components/Top40';

describe('Unavailable Top 40 content', () => {
  it('shows a warning, keeps navigation, and prevents editing when content could not be loaded', () => {
    const data = { year: 2025, description: '', contentUnavailable: true };
    const html = renderToStaticMarkup(
      <Top40 data={data} originalData={data} canEdit prevYear={2024} nextYear={2026} />
    );
    expect(html).toContain('The description and lyrics are temporarily unavailable');
    expect(html).toContain('href="/top40/2026"');
    expect(html).not.toContain('Edit Description');
    expect(html).not.toContain('Edit Lyrics');
  });

  describe('Top 40 streaming links', () => {
    it('links each icon directly to its service in order without an intermediate player', () => {
      const data = {
        year: 2026,
        description: '',
        playlists: {
          apple: { url: 'https://music.apple.com/playlist/example' },
          spotify: { url: 'https://open.spotify.com/playlist/example', embed: '<iframe src="https://open.spotify.com/embed/playlist/example"></iframe>' },
          youtubeMusic: { url: 'https://music.youtube.com/playlist?list=example' },
          youtube: { url: 'https://www.youtube.com/playlist?list=example' },
        },
      };
      const container = document.createElement('div');
      container.innerHTML = renderToStaticMarkup(<Top40 data={data} originalData={data} />);
      const links = Array.from(container.querySelectorAll('a[aria-label]'));
      expect(links.map(link => link.getAttribute('aria-label'))).toEqual([
        'Apple Music', 'Spotify', 'YouTube Music', 'YouTube Video',
      ]);
      expect(links.map(link => link.getAttribute('href'))).toEqual([
        data.playlists.apple.url, data.playlists.spotify.url,
        data.playlists.youtubeMusic.url, data.playlists.youtube.url,
      ]);
      for (const link of links) {
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      }
      expect(container.querySelector('iframe')).toBeNull();
      expect(container.textContent).not.toContain('Open Apple Music Playlist');
    });

    it('omits services without URLs and supports the YouTube Video URL', () => {
      const data = {
        year: 2026,
        description: '',
        playlists: {
          apple: { url: ' ' },
          spotify: { embed: '<iframe></iframe>' },
          youtubeVideo: { url: 'https://www.youtube.com/watch?v=example' },
        },
      };
      const container = document.createElement('div');
      container.innerHTML = renderToStaticMarkup(<Top40 data={data} originalData={data} />);
      const links = container.querySelectorAll('a[aria-label]');
      expect(links).toHaveLength(1);
      expect(links[0]).toHaveAttribute('href', data.playlists.youtubeVideo.url);
    });
  });

  it('does not warn or disable editing when content is available', () => {
    const data = { year: 2025, description: '' };
    const html = renderToStaticMarkup(<Top40 data={data} originalData={data} canEdit />);
    expect(html).not.toContain('temporarily unavailable');
    expect(html).toContain('Edit Description');
    expect(html).toContain('Edit Lyrics');
  });
});
