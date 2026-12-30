import type { MetadataRoute } from "next";
import { listGames } from "@/lib/game";

export const dynamic = "force-dynamic";
const SITE = (process.env.APP_URL || "https://www.pricerealestateright.games").replace(/\/$/, "");

/** Tells Google (and other search engines) every public page, on the main .games address. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = ["", "/games", "/how-it-works", "/leaderboards", "/pro-hub", "/register", "/login"].map((p) => ({
    url: `${SITE}${p}`, lastModified: now, changeFrequency: p === "" || p === "/games" ? "daily" : "weekly", priority: p === "" ? 1 : 0.7,
  }));
  let games: MetadataRoute.Sitemap = [];
  try {
    games = (await listGames("all")).map((g) => ({ url: `${SITE}/games/${g.slug}`, lastModified: g.createdAt, changeFrequency: "daily", priority: 0.6 }));
  } catch { /* database unavailable: still return the main pages */ }
  return [...pages, ...games];
}
