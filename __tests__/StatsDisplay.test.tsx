import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import StatsDisplay from '@/app/components/StatsDisplay';
import stats2026 from '@/app/data/top40/2026/stats.json';

describe('StatsDisplay attribution', () => {
  it('displays the attribution supplied with the stats', () => {
    const html = renderToStaticMarkup(<StatsDisplay stats={{ attribution: 'Playlist breakdown' }} />);
    expect(html).toContain('Playlist breakdown');
    expect(html).not.toContain('MusicBrainz');
  });

  it('preserves the default attribution for existing stats', () => {
    const html = renderToStaticMarkup(<StatsDisplay stats={{}} />);
    expect(html).toContain('Musician metadata provided by MusicBrainz');
  });
});

describe('Language breakdown', () => {
  it('renders language track totals and precise percentages', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<StatsDisplay stats={{ languages: [
      { language: 'English', count: 22 },
      { language: 'Instrumental', count: 11 },
      { language: 'French', count: 6 },
      { language: 'Spanish', count: 1 },
    ] }} />);

    expect(container.textContent).toContain('Language & Instrumental');
    expect(container.textContent).toContain('40TRACKS');
    expect(container.textContent).toContain('English — 22 tracks (55%)');
    expect(container.textContent).toContain('Instrumental — 11 tracks (27.5%)');
    expect(container.textContent).toContain('French — 6 tracks (15%)');
    expect(container.textContent).toContain('Spanish — 1 track (2.5%)');
  });

  it('omits the language chart when no breakdown is available', () => {
    const html = renderToStaticMarkup(<StatsDisplay stats={{}} />);
    expect(html).not.toContain('Language &amp; Instrumental');
  });
});

describe('Decade breakdown', () => {
  it('groups the 2026 release years into decades', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<StatsDisplay stats={{ yearOfRelease: stats2026.yearOfRelease }} />);

    expect(container.textContent).toContain('Decade of Release');
    expect(container.textContent).toContain('2020s — 21 tracks (52.5%)');
    expect(container.textContent).toContain('2010s — 9 tracks (22.5%)');
    expect(container.textContent).toContain('2000s — 2 tracks (5%)');
    expect(container.textContent).toContain('1990s — 1 track (2.5%)');
    expect(container.textContent).toContain('1980s — 4 tracks (10%)');
    expect(container.textContent).toContain('1970s — 3 tracks (7.5%)');
  });

  it('updates the breakdown from release years and omits it when absent', () => {
    const html = renderToStaticMarkup(<StatsDisplay stats={{ yearOfRelease: [
      { year: 1999, count: 2 },
      { year: 1990, count: 1 },
      { year: 2000, count: 1 },
    ] }} />);
    expect(html).toContain('1990s — 3 tracks (75%)');
    expect(html).toContain('2000s — 1 track (25%)');
    expect(renderToStaticMarkup(<StatsDisplay stats={{}} />)).not.toContain('Decade of Release');
  });
});
