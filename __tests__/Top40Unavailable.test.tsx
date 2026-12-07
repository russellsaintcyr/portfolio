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

  it('does not warn or disable editing when content is available', () => {
    const data = { year: 2025, description: '' };
    const html = renderToStaticMarkup(<Top40 data={data} originalData={data} canEdit />);
    expect(html).not.toContain('temporarily unavailable');
    expect(html).toContain('Edit Description');
    expect(html).toContain('Edit Lyrics');
  });
});
