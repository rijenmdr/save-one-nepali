import rawDataset from "@/data/songs.json";
import { songDatasetSchema, type Song } from "./schema";

const dataset = songDatasetSchema.parse(rawDataset);

export function getAllSongs(): readonly Song[] {
  return dataset.songs;
}

export function getSongsByYear(year: number): readonly Song[] {
  return dataset.songs.filter((song) => song.year === year);
}

export function getSongById(id: string): Song | undefined {
  return dataset.songs.find((song) => song.id === id);
}

export function getSongsByEra(era: Song["era"]): readonly Song[] {
  return dataset.songs.filter((song) => song.era === era);
}

export { songDatasetSchema, songSchema } from "./schema";
export type { Song, SongDataset } from "./schema";
