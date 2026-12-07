import fs from 'fs';
import path from 'path';

export interface Top40Track {
  number: number;
  title: string;
  artist: string;
  album: string;
  year: number;
  genre: string;
  language: string;
  coverImage: string;
  trackUrl: string;
}

export function getYearTracks(year: number): Top40Track[] | null {
  const filePath = path.join(process.cwd(), 'app', 'data', 'top40', year.toString(), 'tracks.json');
  if (!fs.existsSync(filePath)) return null;

  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as Top40Track[];
  } catch (error) {
    console.error(`Failed to load tracks for year ${year}:`, error);
    return null;
  }
}
