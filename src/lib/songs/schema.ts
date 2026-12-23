import { z } from "zod";

const bilingualTextSchema = z.object({
  ne: z.string().min(1),
  roman: z.string().min(1),
});

const blurbSchema = z.object({
  en: z.string().min(1),
  ne: z.string().min(1),
});

export const songSchema = z.object({
  id: z.string().min(1),
  year: z.number().int().min(1980).max(2025),
  era: z.enum(["cassette-rise", "pop-expansion", "digital-fm", "youtube-indie", "platform-native"]),
  title: bilingualTextSchema,
  artist: bilingualTextSchema,
  album: z.string().nullable().optional(),
  genres: z.array(z.string().min(1)).min(1),
  blurb: blurbSchema,
  spotifyId: z.string().nullable().optional(),
  spotifyUrl: z.string().url().nullable().optional(),
  youtubeId: z.string().nullable().optional(),
  coverUrl: z.string().url().nullable().optional(),
  citations: z.array(z.string().min(1)),
  popularityEvidence: z.array(z.string().min(1)),
  previewStartSec: z.number().int().nonnegative().optional(),
});

export const songDatasetSchema = z.object({
  songs: z.array(songSchema).min(1),
});

export type Song = z.infer<typeof songSchema>;
export type SongDataset = z.infer<typeof songDatasetSchema>;
