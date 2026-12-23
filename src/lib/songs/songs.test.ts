import { describe, expect, it } from "vitest";
import rawDataset from "@/data/songs.json";
import { getAllSongs, getSongById, getSongsByEra, getSongsByYear } from "./index";
import { songDatasetSchema } from "./schema";

describe("song dataset", () => {
  it("validates and loads 224 provisional nominations", () => {
    const parsed = songDatasetSchema.parse(rawDataset);

    expect(parsed.songs).toHaveLength(224);
  });

  it("keeps open shortlist slots out of the app data", () => {
    expect(getSongsByYear(1994)).toHaveLength(3);
    expect(getSongsByYear(1996)).toHaveLength(4);
    expect(getSongsByYear(1999)).toHaveLength(4);
    expect(getSongsByYear(2002)).toHaveLength(4);
    expect(getSongsByYear(2008)).toHaveLength(4);
  });

  it("supports typed lookup and era filtering", () => {
    expect(getSongById("1980-timro-jasto-mutu")?.artist.roman).toBe("Narayan Gopal");
    expect(getSongsByYear(1980)).toHaveLength(5);
    expect(getSongsByEra("cassette-rise").length).toBeGreaterThan(0);
  });

  it("contains unique song IDs", () => {
    const ids = getAllSongs().map((song) => song.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
