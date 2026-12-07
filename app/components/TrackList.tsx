import Image from 'next/image';
import type { Top40Track } from '@/lib/top40-tracks';

export default function TrackList({ tracks }: { tracks: Top40Track[] }) {
  if (tracks.length === 0) return null;

  return (
    <section className="mb-8" aria-labelledby="track-list-heading">
      <h2 id="track-list-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
        The Top 40
      </h2>
      <div className="overflow-x-auto rounded-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm" role="region" aria-label="Top 40 tracks" tabIndex={0}>
        <table className="w-full table-fixed lg:table-auto text-left text-sm">
          <thead className="border-b border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">
            <tr>
              <th scope="col" className="w-10 px-3 py-3">#</th>
              <th scope="col" className="px-3 py-3">Song &amp; artist</th>
              <th scope="col" className="hidden lg:table-cell px-3 py-3">Album</th>
              <th scope="col" className="hidden lg:table-cell px-3 py-3">Year</th>
              <th scope="col" className="hidden lg:table-cell px-3 py-3">Genre</th>
              <th scope="col" className="hidden lg:table-cell px-3 py-3">Language</th>
            </tr>
          </thead>
          <tbody>
            {tracks.map((track) => (
              <tr key={track.number} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                <td className="px-3 py-3 align-top text-gray-600 dark:text-gray-400">{track.number}</td>
                <td className="px-3 py-3">
                  <div className="flex items-start gap-3">
                    <a href={track.trackUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${track.title} on Apple Music`} className="shrink-0">
                      <Image src={track.coverImage} alt={`${track.album} cover`} width={56} height={56} className="rounded" />
                    </a>
                    <div className="min-w-0 break-words">
                      <a href={track.trackUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-900 dark:text-white hover:text-primary hover:underline">
                        {track.title}
                      </a>
                      <div className="text-gray-600 dark:text-gray-400">{track.artist}</div>
                      <div className="mt-1 text-xs text-gray-600 dark:text-gray-400 lg:hidden">
                        <div>{track.album}</div>
                        <div>{track.year} · {track.genre} · {track.language}</div>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="hidden lg:table-cell px-3 py-2 text-gray-700 dark:text-gray-300">{track.album}</td>
                <td className="hidden lg:table-cell px-3 py-2 text-gray-700 dark:text-gray-300">{track.year}</td>
                <td className="hidden lg:table-cell px-3 py-2 text-gray-700 dark:text-gray-300">{track.genre}</td>
                <td className="hidden lg:table-cell px-3 py-2 text-gray-700 dark:text-gray-300">{track.language}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
        Artwork and track links from Apple Music.
      </p>
    </section>
  );
}
