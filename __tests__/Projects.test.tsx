import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Projects from '@/app/components/Projects';

describe('Projects', () => {
  it('links the Top 40 panel to the playlist and displays its cover', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<Projects />);

    const heading = Array.from(container.querySelectorAll('h3'))
      .find((element) => element.textContent === 'My Annual Top 40');
    const panel = heading?.parentElement?.parentElement;
    expect(panel?.querySelector('a[href="/top40"]')?.textContent).toBe('View Project');
    expect(panel?.querySelector('img')?.getAttribute('alt')).toBe("Russell's Top 40 2026 cover artwork");
    expect(panel?.querySelector('img')?.getAttribute('src')).toContain('top40-2026.jpeg');
  });

  it('keeps external demos opening in a new tab', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<Projects />);

    const link = container.querySelector('a[href="https://briansaintcyr.com"]');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
