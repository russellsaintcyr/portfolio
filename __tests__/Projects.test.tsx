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
    const projectLink = Array.from(panel?.querySelectorAll('a') ?? [])
      .find((element) => element.textContent === 'View Project');
    const imageLink = panel?.querySelector('img')?.closest('a');
    expect(projectLink?.getAttribute('href')).toBe('/top40');
    expect(imageLink?.getAttribute('href')).toBe(projectLink?.getAttribute('href'));
    expect(imageLink?.hasAttribute('target')).toBe(false);
    expect(panel?.querySelector('img')?.getAttribute('alt')).toBe("Russell's Top 40 2026 cover artwork");
    expect(panel?.querySelector('img')?.getAttribute('src')).toContain('top40-2026.jpeg');
    const background = panel?.querySelector<HTMLElement>('[aria-hidden="true"]');
    expect(background?.style.backgroundImage).toContain('/top40-2026.jpeg');
    expect(background?.style.backgroundRepeat).toBe('repeat');
    expect(background?.style.backgroundSize).toBe('96px 96px');
    expect(background).toHaveClass('opacity-20', 'pointer-events-none');
  });

  it('keeps external demos opening in a new tab', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<Projects />);

    const link = container.querySelector('a[href="https://briansaintcyr.com"]');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
    const panel = link?.parentElement?.parentElement;
    expect(panel?.querySelector('img')?.closest('a')).toBeNull();
    expect(panel?.querySelector('[style*="background-image"]')).toBeNull();
  });
});
