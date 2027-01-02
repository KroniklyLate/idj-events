import type { SeasonId } from "@/lib/seasons";

export const seasonPages = [
  "home",
  "packages",
  "services",
  "about",
  "contact",
  "calendar",
  "nightlife",
  "blog",
] as const;

export type SeasonPage = (typeof seasonPages)[number];

export type SeasonPhoto = {
  src: string;
  avif: string;
  alt: string;
  photographer: string;
  license: string;
  sourceUrl: string;
  place: string;
};

function photo(
  season: SeasonId,
  page: SeasonPage,
  alt: string,
  photographer: string,
  license: string,
  sourceUrl: string,
  place: string,
): SeasonPhoto {
  return {
    src: `/images/seasons/${season}/${page}.webp`,
    avif: `/images/seasons/${season}/${page}.avif`,
    alt,
    photographer,
    license,
    sourceUrl,
    place,
  };
}

export const seasonPhotos: Record<SeasonId, Record<SeasonPage, SeasonPhoto>> = {
  winter: {
    home: photo(
      "winter",
      "home",
      "Snowy Emerald Bay and Fannette Island on Lake Tahoe in winter",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-winter-view-of-lake-tahoe-30175616/",
      "Emerald Bay, Lake Tahoe",
    ),
    packages: photo(
      "winter",
      "packages",
      "Winter shoreline and pines around Emerald Bay on Lake Tahoe",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/breathtaking-view-of-lake-tahoe-in-winter-28614866/",
      "Emerald Bay, Lake Tahoe",
    ),
    services: photo(
      "winter",
      "services",
      "Snow-covered rocks and calm winter water on the Lake Tahoe shoreline",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/photo-of-snowy-mountain-35483564/",
      "Lake Tahoe shoreline",
    ),
    about: photo(
      "winter",
      "about",
      "Snow-covered overlook above Emerald Bay at Lake Tahoe",
      "Patricia N.",
      "Pexels License",
      "https://www.pexels.com/photo/green-pine-trees-on-snow-covered-ground-near-body-of-water-12129430/",
      "Emerald Bay, Lake Tahoe",
    ),
    contact: photo(
      "winter",
      "contact",
      "Winter sunset over snowy Lake Tahoe peaks and water",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/lake-tahoe-at-sunset-20762951/",
      "Lake Tahoe",
    ),
    calendar: photo(
      "winter",
      "calendar",
      "Snowy Lake Tahoe coast and evergreen forest under a winter sky",
      "mohamadreza chz",
      "Pexels License",
      "https://www.pexels.com/photo/trees-in-forest-on-coast-in-winter-16043136/",
      "Lake Tahoe",
    ),
    nightlife: photo(
      "winter",
      "nightlife",
      "Winter overlook of Lake Tahoe with snow, pines, and open water",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-winter-landscape-of-lake-tahoe-35483567/",
      "Lake Tahoe",
    ),
    blog: photo(
      "winter",
      "blog",
      "Winter aerial view of Lake Tahoe’s Glenbrook shoreline",
      "Riccardo Zerbinati",
      "Pexels License",
      "https://www.pexels.com/photo/hills-and-forest-on-lakeshore-in-winter-17862787/",
      "Glenbrook, Lake Tahoe",
    ),
  },
  spring: {
    home: photo(
      "spring",
      "home",
      "Clear spring water and snow-capped Sierra peaks at Lake Tahoe",
      "Elena Cruz",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-view-of-lake-tahoe-with-rocky-shoreline-39557121/",
      "Lake Tahoe",
    ),
    packages: photo(
      "spring",
      "packages",
      "April view of Lake Tahoe from a rocky overlook with snow on the peaks",
      "Kendall Hoopes",
      "Pexels License",
      "https://www.pexels.com/photo/photo-of-pine-trees-near-lake-1015556/",
      "Lake Tahoe",
    ),
    services: photo(
      "spring",
      "services",
      "March shoreline at Lake Tahoe with clear water and snow-capped mountains",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/serene-lake-tahoe-with-rocky-shoreline-and-mountains-30408302/",
      "Lake Tahoe",
    ),
    about: photo(
      "spring",
      "about",
      "Turquoise March water and granite boulders on the Lake Tahoe shore",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-view-of-turquoise-lake-with-rocky-shoreline-30408219/",
      "Lake Tahoe",
    ),
    contact: photo(
      "spring",
      "contact",
      "April Lake Tahoe water framed by pines and a turning shoreline tree",
      "Jeff Wiles",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-view-of-lake-tahoe-s-clear-waters-and-forest-37100763/",
      "Logan Shoals, Lake Tahoe",
    ),
    calendar: photo(
      "spring",
      "calendar",
      "Late May rocky shoreline and clear water at Lake Tahoe",
      "Craig Rowtham",
      "Pexels License",
      "https://www.pexels.com/photo/tranquil-lake-tahoe-shoreline-with-rocky-landscape-31854481/",
      "Lake Tahoe",
    ),
    nightlife: photo(
      "spring",
      "nightlife",
      "May shoreline pines and clear Lake Tahoe water",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-view-of-lake-tahoe-s-crystal-clear-waters-37578671/",
      "Lake Tahoe",
    ),
    blog: photo(
      "spring",
      "blog",
      "May sailboats on Lake Tahoe beneath pine trees",
      "Jeff Wiles",
      "Pexels License",
      "https://www.pexels.com/photo/sailboats-on-tranquil-lake-tahoe-in-summer-37606798/",
      "Lake Tahoe",
    ),
  },
  summer: {
    home: photo(
      "summer",
      "home",
      "Bright summer turquoise water and granite shore at Lake Tahoe",
      "Soly Moses",
      "Pexels License",
      "https://www.pexels.com/photo/green-trees-on-the-shore-6786455/",
      "Lake Tahoe",
    ),
    packages: photo(
      "summer",
      "packages",
      "Summer rocky shoreline and clear Lake Tahoe water",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/a-rocky-shoreline-with-water-and-rocks-28118350/",
      "Lake Tahoe",
    ),
    services: photo(
      "summer",
      "services",
      "Fannette Island in Emerald Bay on a clear Lake Tahoe day",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/emerald-bay-state-park-in-lake-tahoe-usa-30258179/",
      "Emerald Bay, Lake Tahoe",
    ),
    about: photo(
      "summer",
      "about",
      "Summer aerial view of Lake Tahoe’s blue water and shoreline road",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-aerial-view-of-lake-tahoe-in-summer-30396467/",
      "Lake Tahoe",
    ),
    contact: photo(
      "summer",
      "contact",
      "Summer South Lake Tahoe water, forested island, and Sierra mountains",
      "Irina Cherepanov",
      "Pexels License",
      "https://www.pexels.com/photo/coniferous-trees-by-the-lake-19991285/",
      "South Lake Tahoe",
    ),
    calendar: photo(
      "summer",
      "calendar",
      "June Lake Tahoe shoreline with pines and calm water",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-view-of-lake-tahoe-with-pine-trees-28539378/",
      "Lake Tahoe",
    ),
    nightlife: photo(
      "summer",
      "nightlife",
      "Summer rocky shoreline path beside clear Lake Tahoe water",
      "Stephen Leonardi",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-view-of-lake-tahoe-from-rocky-shoreline-38101535/",
      "Lake Tahoe",
    ),
    blog: photo(
      "summer",
      "blog",
      "Summer Lake Tahoe pier, pines, and bright blue water",
      "Jim Wilson",
      "Pexels License",
      "https://www.pexels.com/photo/serene-lake-tahoe-scenic-summer-view-with-pier-38389021/",
      "Lake Tahoe",
    ),
  },
  fall: {
    home: photo(
      "fall",
      "home",
      "Golden fall foliage along the water and mountains at South Lake Tahoe",
      "Hongzheng Tian",
      "Pexels License",
      "https://www.pexels.com/photo/mountains-near-body-of-water-10197404/",
      "South Lake Tahoe",
    ),
    packages: photo(
      "fall",
      "packages",
      "Autumn aspens reflected in a Lake Tahoe basin lake",
      "PxHere contributor",
      "CC0",
      "https://pxhere.com/en/photo/1034486",
      "Lake Tahoe, tagged by the source",
    ),
    services: photo(
      "fall",
      "services",
      "October Lake Tahoe water, pines, and shoreline boulders",
      "Deise Elen",
      "Pexels License",
      "https://www.pexels.com/photo/scenic-view-of-lake-tahoe-s-clear-waters-and-forest-35012075/",
      "Lake Tahoe",
    ),
    about: photo(
      "fall",
      "about",
      "Emerald Bay and Fannette Island at twilight, framed by evergreen trees and calm Lake Tahoe water",
      "PxHere contributor",
      "CC0",
      "https://pxhere.com/en/photo/1088247",
      "Emerald Bay, Lake Tahoe",
    ),
    contact: photo(
      "fall",
      "contact",
      "October emerald water and rocky shoreline at Lake Tahoe",
      "Line Knipst",
      "Pexels License",
      "https://www.pexels.com/photo/emerald-water-of-lake-tahoe-19399298/",
      "Lake Tahoe",
    ),
    calendar: photo(
      "fall",
      "calendar",
      "October South Lake Tahoe shoreline with pines and open water",
      "Line Knipst",
      "Pexels License",
      "https://www.pexels.com/photo/coniferous-forest-growing-by-lake-18833024/",
      "South Lake Tahoe",
    ),
    nightlife: photo(
      "fall",
      "nightlife",
      "Tall aspens in fall color at South Lake Tahoe",
      "Ruvim",
      "Pexels License",
      "https://www.pexels.com/photo/autumn-trees-in-the-forest-14344637/",
      "South Lake Tahoe",
    ),
    blog: photo(
      "fall",
      "blog",
      "Orange autumn aspens in South Lake Tahoe",
      "Ruvim",
      "Pexels License",
      "https://www.pexels.com/photo/forest-trees-with-orange-leaves-14344639/",
      "South Lake Tahoe",
    ),
  },
};

export function seasonPhoto(season: SeasonId, page: SeasonPage): SeasonPhoto {
  return seasonPhotos[season][page];
}

export function isSeasonPage(value: string): value is SeasonPage {
  return (seasonPages as readonly string[]).includes(value);
}

export function seasonPageFromPath(pathname: string): SeasonPage {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return "home";
  const first = clean.slice(1).split("/")[0];
  if (first === "events") return "calendar";
  if (first === "photo-credits") return "about";
  return isSeasonPage(first) ? first : "home";
}
