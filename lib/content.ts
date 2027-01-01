// ---------------------------------------------------------------------------
// PLACEHOLDER CONTENT
// Every string and figure in this file is illustrative scaffolding for launch
// day, not verified copy. Per docs/03-homepage-spec.md §5 (Content Integrity
// Guardrails), resident quotes, the emotional numeral, and Mikey's quote must
// be replaced with real, sourced material before this goes live — none of it
// should ship to production as-is.
// ---------------------------------------------------------------------------

export type Neighborhood = {
  slug: string;
  name: string;
  /** One defining figure shown in the Journey panel (Doc 03 §3.4a) */
  headlineStat: { label: string; value: string };
  tags: Array<
    | "walkable"
    | "top-schools"
    | "quiet-suburban"
    | "close-to-strip"
    | "up-and-coming"
  >;
  description: string;
  /** Art direction for this neighborhood's placeholder photography — documentary
   * lifestyle per Doc 02 §8: people living, warm natural light, never Strip/neon. */
  photoDirection: string;
  metrics: {
    medianPrice: number; // USD
    walkScore: number; // 0–100
    commuteToStrip: number; // minutes
    schoolRating: number; // 0–10
  };
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "summerlin",
    name: "Summerlin",
    headlineStat: { label: "Walk Score", value: "54" },
    tags: ["top-schools", "quiet-suburban"],
    description:
      "Master-planned, trail-laced, and built around the sunset light hitting Red Rock.",
    photoDirection:
      "Summerlin at golden hour — a runner on a Red Rock trail before the heat, red sandstone glowing behind low master-planned rooftops",
    metrics: { medianPrice: 615000, walkScore: 54, commuteToStrip: 27, schoolRating: 8.2 },
  },
  {
    slug: "henderson",
    name: "Henderson",
    headlineStat: { label: "Median Price", value: "$525K" },
    tags: ["top-schools", "quiet-suburban"],
    description:
      "The valley's widest range of communities: new master-plans, a lake, hillside estates, and a historic downtown, each a different way to live.",
    photoDirection:
      "Henderson in early evening — families on a tree-lined park path, water-district green against the desert, unhurried and easy",
    metrics: { medianPrice: 525000, walkScore: 48, commuteToStrip: 24, schoolRating: 8.0 },
  },
  {
    slug: "downtown-arts-district",
    name: "Downtown Arts District",
    headlineStat: { label: "Walk Score", value: "88" },
    tags: ["walkable", "up-and-coming", "close-to-strip"],
    description:
      "Murals, coffee counters, and the closest thing Vegas has to a walk-everywhere neighborhood.",
    photoDirection:
      "Downtown Arts District mid-morning — muralled brick, a coffee counter spilling onto the sidewalk, regulars who clearly know each other",
    metrics: { medianPrice: 410000, walkScore: 88, commuteToStrip: 12, schoolRating: 6.4 },
  },
  {
    slug: "green-valley",
    name: "Green Valley",
    headlineStat: { label: "School Rating", value: "8.6 / 10" },
    tags: ["top-schools", "quiet-suburban"],
    description:
      "Established, tree-lined, and consistently the answer when someone asks about schools first.",
    photoDirection:
      "Green Valley after school — kids biking a shaded, established street, mature trees and open garages, lived-in and settled",
    metrics: { medianPrice: 495000, walkScore: 51, commuteToStrip: 22, schoolRating: 8.6 },
  },
  {
    slug: "lake-las-vegas",
    name: "Lake Las Vegas",
    headlineStat: { label: "Median Price", value: "$780K" },
    tags: ["quiet-suburban"],
    description:
      "Water where you don't expect it, and a resort-quiet pace year-round.",
    photoDirection:
      "Lake Las Vegas at dusk — still water catching the last light, a couple walking the promenade, resort-quiet and unhurried",
    metrics: { medianPrice: 780000, walkScore: 39, commuteToStrip: 32, schoolRating: 7.8 },
  },
];

export type VideoItem = {
  id: string;
  title: string;
  duration: string;
  /** Real published YouTube video id. When set, the featured slot renders a live
   * youtube-nocookie embed instead of the placeholder poster. */
  youtubeId?: string;
};

// Every entry is a real, published LVINIT video.
//
// ORDER IS EDITORIAL, and it drives the homepage section (components/Videos.tsx):
// index 0 is the video sitting in the large featured player on load, and the
// rest fill the supporting row left to right. The relocation opener holds
// position 0 deliberately — it is the top-of-funnel piece — with the core
// buyer-decision videos behind it.
//
// KEEP THIS LIST AT FIVE. The homepage renders one featured video plus a
// four-card row (grid-cols-1 / sm:grid-cols-2 / lg:grid-cols-4), which divides
// evenly at every breakpoint. Videos.tsx caps the supporting row at four so a
// sixth entry can never orphan a card on its own line, but that means a sixth
// entry would silently drop off the homepage. When a new video earns a place
// here, retire one rather than appending — the section is curated, not a feed.
//
// Each entry needs a 1280x720 poster at /public/images/video-<id>.jpg, which
// is the path Videos.tsx builds from the id.
export const videos: VideoItem[] = [
  {
    id: "moving-to-las-vegas-2026-choose-the-area",
    youtubeId: "nyK0cchUt14",
    title: "Moving to Las Vegas in 2026? Choose the Area Before the House",
    duration: "5:45",
  },
  {
    id: "new-build-vs-resale-las-vegas",
    youtubeId: "2w-zkNv5Ta4",
    title: "New Build vs Resale in Las Vegas: Which Should You Buy?",
    // 5:09 is what YouTube's own player reports (lengthSeconds 309, read from
    // the player data on 2026-09-10). Matches the PT5M9S in the VideoObject
    // JSON-LD on /guides/new-build-vs-resale-las-vegas. Keep the two in step.
    duration: "5:09",
  },
  {
    id: "what-500k-gets-you-in-las-vegas",
    youtubeId: "Tzxid_nM2nA",
    title: "What $500K Actually Gets You in Las Vegas",
    duration: "12:16",
  },
  {
    id: "summerlin-vs-henderson-vs-southwest",
    youtubeId: "ZAU9hPQ_1Hk",
    title:
      "Summerlin vs Henderson vs Southwest Las Vegas: Which Area Fits You Best?",
    // 14:34 is what YouTube's own player reports. This read "14:33" until
    // 2026-09-10; corrected at Mikey's direction, with the live YouTube
    // runtime treated as the source of truth. It now matches the VideoObject
    // JSON-LD on /guides/summerlin-vs-henderson-vs-southwest-las-vegas
    // (PT14M34S). Keep the two in step if either ever changes.
    duration: "14:34",
  },
  {
    id: "rent-first-or-buy-first-las-vegas",
    youtubeId: "2rboWkJ9j48",
    title: "Rent First or Buy First When Moving to Las Vegas?",
    duration: "8:08",
  },
];

export type Guide = {
  slug: string;
  title: string;
  dek: string;
  byline: string;
  /** Human-readable display date, e.g. "August 2026". Kept for existing UI. */
  date: string;
  /**
   * Machine-readable publication date, `YYYY-MM-DD`. This is what the homepage
   * feed and `/guides` sort on — `date` alone is too coarse (several pieces
   * share "August 2026").
   *
   * MUST match the `datePublished` in the destination page's `StoryMeta`
   * (lib/story.ts) so the card, the Article schema, and the sitemap never
   * disagree. Never invent one: if a piece has no verified publication date,
   * leave it off and it stays out of the dated feeds.
   */
  publishedAt?: string;
  category: string;
  /**
   * Editorial status. Defaults to "published" when omitted. Anything marked
   * "draft" is excluded from `publishedGuides` — and therefore from both the
   * homepage feed and `/guides` — while still living in the registry.
   */
  status?: "published" | "draft";
  /**
   * Temporary editorial pin. A pinned guide is moved to the top of the
   * `/guides` index (`guidesIndex`) regardless of its date. It does NOT
   * change `publishedAt`, the homepage "Latest" feed, or the sitemap.
   * Remove the flag to unpin.
   */
  pinned?: boolean;
  pullQuote?: string;
  /**
   * The card image, in /public/images. Either a real photograph of this story
   * or a generated LVINIT editorial cover — `imageMode` says which, and the two
   * are never interchangeable. Only ever set this to a file that genuinely
   * belongs to this piece; never a filename-convention guess, and never a
   * generic stand-in photo to fill the slot.
   *
   * Omitting it is still valid: the card renders its designed non-photographic
   * fallback and looks finished.
   */
  image?: string;
  /**
   * What `image` actually is. Defaults to "photo" when omitted, because that
   * was the only kind of image this registry held before covers existed.
   *
   *   "photo"           — a real, verified photograph. Requires `imageAlt`.
   *   "editorial-cover" — abstract artwork from
   *                       `scripts/generate-guide-cover.mjs`. Decorative: the
   *                       card renders it with an empty alt, since everything
   *                       it "says" (category, subject, wordmark) is already
   *                       read out as text beside it. Do not write `imageAlt`
   *                       for one, and never describe it as a photograph.
   */
  imageMode?: "photo" | "editorial-cover";
  /** Alt text for `image`. Required whenever `imageMode` is "photo". */
  imageAlt?: string;
  /**
   * Root-relative link to the published guide. Entries without one are not
   * eligible for any feed — LVINIT never ships a card that goes nowhere.
   */
  href?: string;
};

/**
 * The canonical editorial registry. Every published LVINIT guide, feature, and
 * article gets exactly one entry here — that is what makes it discoverable in
 * the homepage "Latest from LVINIT" feed and at `/guides`.
 *
 * Publishing checklist for a new piece: `href` pointing at the real route,
 * `publishedAt` matching the page's `StoryMeta.datePublished`, a `category`, a
 * `dek`, and a card image. No homepage file needs editing — the feed picks the
 * newest three on its own.
 *
 * The card image, in strict order of preference:
 *   1. a genuine photograph of this story — `image` + `imageAlt`, no
 *      `imageMode` needed. Always the first choice when Mikey has one.
 *   2. otherwise a generated LVINIT editorial cover — `image` +
 *      `imageMode: "editorial-cover"`, produced by
 *      `scripts/generate-guide-cover.mjs` (see that file's header).
 *   3. nothing at all, which is still valid — the card falls back to its
 *      designed panel.
 * What is never acceptable is a stand-in photo standing in for a missing one.
 */
export const guides: Guide[] = [
  {
    slug: "csn-medical-education-training-center-las-vegas-medical-district",
    title: "A Medical Job Training Center With Childcare Is Planned Near UMC",
    dek: "CSN and the city want to build it at Shadow Lane and Wellness Way. What's planned, which jobs it would train for, who's paying, and what isn't set yet.",
    byline: "LVINIT Editorial",
    date: "January 2027",
    publishedAt: "2027-01-01",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar fallback #1,
    // LR-CSN-MEDICAL-EDUCATION-TRAINING-CENTER. No first-party photo of the
    // Medical District exists, so it carries a generated editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug csn-medical-education-training-center-las-vegas-medical-district \
    //     --category "Local Feature" --subject "Medical Training" \
    //     --out csn-medical-training-center-las-vegas-editorial-cover.webp
    image: "/images/covers/csn-medical-training-center-las-vegas-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/csn-medical-education-training-center-las-vegas-medical-district",
  },
  {
    slug: "las-vegas-sewer-rates-increase-january-2027",
    title: "Las Vegas Sewer Bills Go Up Jan. 1. Here's Who Pays",
    dek: "City of Las Vegas sewer fees rise 8.2%, or $30.06 a year for a house without a pool. How to tell if it applies to you, and the rebate for homeowners 60 and older.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-31",
    category: "Cost of Living",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-CLV-SEWER-RATES-JAN-2027. Photo is The Lakes, inside city limits.
    image: "/images/editorial/the-lakes-las-vegas-waterfront-homes-aerial.jpg",
    imageAlt:
      "Aerial of large waterfront homes with boat docks along a man-made lake at The Lakes in Las Vegas, with mountains at dusk.",
    href: "/guides/las-vegas-sewer-rates-increase-january-2027",
  },
  {
    slug: "durango-casino-north-expansion-southwest-las-vegas",
    title: "Bowling, Movies and a Country Bar: What's Being Built at Durango",
    dek: "Durango Casino's north expansion is expected to open in the third quarter of 2027. What's going in, what changed, and what hasn't been announced.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-30",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-DURANGO-CASINO-NORTH-EXPANSION. The only first-party photo of the
    // expansion is a small crop, used inline, so the card is an editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug durango-casino-north-expansion-southwest-las-vegas \
    //     --category "Local Feature" --subject "Durango's Expansion" \
    //     --out durango-casino-north-expansion-editorial-cover.webp
    image: "/images/covers/durango-casino-north-expansion-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/durango-casino-north-expansion-southwest-las-vegas",
  },
  {
    slug: "las-vegas-museum-of-art-grand-central-galleries-symphony-park",
    title: "Las Vegas Is Getting an Art Museum. Its First Gallery Opens in April",
    dek: "Grand Central Galleries is planned for Symphony Park in April 2027, starting with a Monet show. Where it is, what's inside, and when the main museum follows.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-29",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-LVMA-GRAND-CENTRAL-GALLERIES-SYMPHONY-PARK. No first-party photo of
    // Symphony Park exists, so it carries a generated editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug las-vegas-museum-of-art-grand-central-galleries-symphony-park \
    //     --category "Local Feature" --subject "Las Vegas Museum of Art" \
    //     --out las-vegas-museum-of-art-symphony-park-editorial-cover.webp
    image: "/images/covers/las-vegas-museum-of-art-symphony-park-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/las-vegas-museum-of-art-grand-central-galleries-symphony-park",
  },
  {
    slug: "macys-spring-mountain-road-food-court-event-center-chinatown-las-vegas",
    title: "What's Planned for the Macy's Building on Spring Mountain Road",
    dek: "Clark County approved a plan for shops, a food court and an event center in Chinatown. What's in it, why county staff objected, and what isn't decided yet.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-28",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-4450-SPRING-MTN-MACYS-BACKSTAGE-CONVERSION. No first-party photo of
    // the building exists, so it carries a generated editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug macys-spring-mountain-road-food-court-event-center-chinatown-las-vegas \
    //     --category "Local Feature" --subject "4450 Spring Mountain" \
    //     --out 4450-spring-mountain-chinatown-editorial-cover.webp
    image: "/images/covers/4450-spring-mountain-chinatown-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/macys-spring-mountain-road-food-court-event-center-chinatown-las-vegas",
  },
  {
    slug: "marble-manor-redevelopment-historic-westside-las-vegas",
    title: "Marble Manor: What's Being Built on Las Vegas's Historic Westside",
    dek: "A 1953 public housing complex is being replaced with 627 homes, and the city just approved the next 166. Who they're for, where each phase stands, and when the first ones could open.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-27",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-MARBLE-MANOR-REDEVELOPMENT-HISTORIC-WESTSIDE. No first-party photo of
    // Marble Manor exists, so it carries a generated editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug marble-manor-redevelopment-historic-westside-las-vegas \
    //     --category "Local Feature" --subject "Marble Manor" \
    //     --out marble-manor-historic-westside-editorial-cover.webp
    image: "/images/covers/marble-manor-historic-westside-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/marble-manor-redevelopment-historic-westside-las-vegas",
  },
  {
    slug: "nevada-crosswalk-parking-law-20-feet-las-vegas",
    title: "Parking Near a Crosswalk in Las Vegas: The 20-Foot Rule Gets Real Tickets January 1",
    dek: "From New Year's Day, police can ticket you for parking within 20 feet of a crosswalk, painted or not. What counts, how far 20 feet really is, and what a ticket could cost.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-26",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-NV-CROSSWALK-PARKING-20-FEET-JAN-2027. No hero-eligible first-party
    // photo of a crosswalk exists, so it carries a generated editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug nevada-crosswalk-parking-law-20-feet-las-vegas \
    //     --category "Local Feature" --subject "Crosswalk Parking" \
    //     --out nevada-crosswalk-parking-law-las-vegas-editorial-cover.webp
    image: "/images/covers/nevada-crosswalk-parking-law-las-vegas-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/nevada-crosswalk-parking-law-20-feet-las-vegas",
  },
  {
    slug: "summerlin-west-valley-name-change-clark-county",
    title: "Is Summerlin Being Renamed “West Valley”? What the County Proposal Would Actually Change",
    dek: "The community keeps its name. Clark County will hear a proposal January 6 to rename the government town that covers Summerlin's southern side. What would change, what wouldn't, and what else is in the deal.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-25",
    category: "Neighborhoods",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-SUMMERLIN-TOWN-WEST-VALLEY-RENAME. First-party drone photo of Mesa
    // Ridge Park, at Summerlin's southern end; first hero use.
    image: "/images/features/summerlin-mesa-ridge-park-drone.webp",
    imageAlt:
      "Aerial view east over Mesa Ridge Park at the southern end of Summerlin, with tile-roofed homes and the Las Vegas Strip on the horizon.",
    href: "/guides/summerlin-west-valley-name-change-clark-county",
  },
  {
    slug: "christmas-tree-recycling-las-vegas-drop-off-locations",
    title: "Where to Recycle Your Christmas Tree in Las Vegas, by Part of Town",
    dek: "More than 30 free drop-off sites across the valley, sorted by part of town. When each city takes trees, what to strip off first, two sites that moved, and where Henderson residents can get free mulch.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-24",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-CHRISTMAS-TREE-RECYCLING-2026-27. No first-party photo of a drop site
    // exists, so it carries a generated editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug christmas-tree-recycling-las-vegas-drop-off-locations \
    //     --category "Local Feature" --subject "Tree Recycling" \
    //     --out christmas-tree-recycling-las-vegas-editorial-cover.webp
    image: "/images/covers/christmas-tree-recycling-las-vegas-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/christmas-tree-recycling-las-vegas-drop-off-locations",
  },
  {
    slug: "las-vegas-nba-team-arena-location",
    title: "Las Vegas Is Getting an NBA Team. Where Will the Arena Go?",
    dek: "The NBA awarded Las Vegas its 31st team, starting in 2029-30, but the owners haven't said where they'll build the arena. The two north Strip favorites, the other sites in play, and what each would mean if you live here.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-23",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-NBA-LAS-VEGAS-EXPANSION-TEAM-ARENA-SITE. No first-party photo of the
    // north Strip sites exists, so it carries a generated editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug las-vegas-nba-team-arena-location \
    //     --category "Local Feature" --subject "NBA Arena" \
    //     --out las-vegas-nba-arena-location-editorial-cover.webp
    image: "/images/covers/las-vegas-nba-arena-location-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/las-vegas-nba-team-arena-location",
  },
  {
    slug: "pacific-place-resort-spring-mountain-road-chinatown-las-vegas",
    title: "Pacific Place: The 65-Story Resort Planned at Chinatown's I-15 Entrance, and Why It Still Isn't Built",
    dek: "Clark County commissioners approved plans for a 28-acre resort, condo and office project at Spring Mountain Road and I-15, News 3 reports. The site was first approved for a resort in 2007. What's planned, the traffic concerns, and what has to happen first.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-22",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-PACIFIC-PLACE-CHINATOWN-GATEWAY-RESORT (approval per News 3,
    // 2026-12-21). No first-party photo of the site exists, so it carries a
    // generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug pacific-place-resort-spring-mountain-road-chinatown-las-vegas \
    //     --category "Local Feature" --subject "Pacific Place" \
    //     --out pacific-place-chinatown-resort-editorial-cover.webp
    image: "/images/covers/pacific-place-chinatown-resort-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/pacific-place-resort-spring-mountain-road-chinatown-las-vegas",
  },
  {
    slug: "las-vegas-bus-fares-august-2027-rtc-deuce-prices",
    title: "Las Vegas Bus Fares Go Up in August 2027: What Every RTC and Deuce Pass Will Cost",
    dek: "The RTC approved its first fare increase since 2010: $2.50 a ride, $7 for 24 hours, $80 for 31 days and $5 a ride on the Strip. Every new price, the passes going away, and who still pays half.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-21",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar item
    // LR-RTC-FARE-INCREASE-2027 (board vote 2026-12-10). No first-party RTC
    // bus photo exists, so it carries a generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug las-vegas-bus-fares-august-2027-rtc-deuce-prices \
    //     --category "Local Feature" --subject "Las Vegas Bus Fares" \
    //     --out las-vegas-bus-fares-editorial-cover.webp
    image: "/images/covers/las-vegas-bus-fares-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/las-vegas-bus-fares-august-2027-rtc-deuce-prices",
  },
  {
    slug: "summit-house-downtown-summerlin-condo-towers",
    title: "Summit House: The Two 21-Story Condo Towers Approved for Downtown Summerlin",
    dek: "Clark County commissioners approved Howard Hughes' Summit House 5-2 on Dec. 16, News 3 reports: two 21-story towers, 260 condos and a 290-foot height where 240 is the norm. What the plans show and what's still unknown.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-20",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-SUMMIT-HOUSE-SUMMERLIN (approved 2026-12-16 per News 3). Card image is
    // the hero: a contextual Downtown Summerlin drone still, not the site.
    image: "/images/editorial/downtown-summerlin-retail-lawn-hotel-tower-aerial.jpg",
    imageAlt:
      "Aerial view of Downtown Summerlin's lawns, retail buildings and parking, with the Red Rock Resort hotel tower and desert mountains behind.",
    href: "/guides/summit-house-downtown-summerlin-condo-towers",
  },
  {
    slug: "bonnie-springs-ranch-reserve-at-red-rock-canyon-hotel-plan",
    title: "What's Being Built at the Old Bonnie Springs Ranch: A 64-Room Red Rock Hotel",
    dek: "Clark County's Zoning Commission approved The Reserve at Red Rock Canyon on Dec. 16, KLAS reports: a 64-room boutique hotel with cottages, a spa, an events center and a wine pavilion on the former Bonnie Springs Ranch off SR-159. County staff had recommended denial. What's planned and why staff objected.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-19",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-RESERVE-AT-RED-ROCK-CANYON-BONNIE-SPRINGS-HOTEL (approved 2026-12-16
    // per KLAS). No first-party Bonnie Springs photo exists, so it carries a
    // generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug bonnie-springs-ranch-reserve-at-red-rock-canyon-hotel-plan \
    //     --category "Local Feature" --subject "Bonnie Springs" \
    //     --out bonnie-springs-reserve-red-rock-hotel-editorial-cover.webp
    image: "/images/covers/bonnie-springs-reserve-red-rock-hotel-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/bonnie-springs-ranch-reserve-at-red-rock-canyon-hotel-plan",
  },
  {
    slug: "rebecca-place-clark-county-community-land-trust-homes-las-vegas",
    title: "Rebecca Place: What Clark County's New Land-Trust Homes Cost and Who Qualifies",
    dek: "Foundations are being poured for 30 Welcome Home Community Land Trust homes near Tropical Pkwy and Rebecca Rd in northwest Las Vegas, priced from about $267,400. The prices, the income rules, how owning the house but not the land works, and how to start.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-18",
    category: "Buyer Guide",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-REBECCA-PLACE-CLT-HOMES-NW (foundations reported 2026-12-17). No
    // first-party Rebecca Place photo exists, so it carries a generated
    // LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug rebecca-place-clark-county-community-land-trust-homes-las-vegas \
    //     --category "Buyer Guide" --subject "Rebecca Place" \
    //     --out rebecca-place-community-land-trust-editorial-cover.webp
    image: "/images/covers/rebecca-place-community-land-trust-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/rebecca-place-clark-county-community-land-trust-homes-las-vegas",
  },
  {
    slug: "new-orleans-square-commercial-center-vacate-redevelopment-las-vegas",
    title: "Clark County Will Empty New Orleans Square at Commercial Center and Hold It. Here's What That Means",
    dek: "On Dec. 16 the county's Redevelopment Agency chose to move the remaining tenants out of New Orleans Square at 900 Liberace Ave and hold the property, rather than spend about $25 million to rehab it or tear it down. What it means for the businesses inside and what happens next.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-17",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-CC-RDA-NEW-ORLEANS-SQUARE-900-LIBERACE (RDA vote 2026-12-16). No
    // first-party photo of Commercial Center exists, so it carries a
    // generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug new-orleans-square-commercial-center-vacate-redevelopment-las-vegas \
    //     --category "Local Feature" --subject "New Orleans Square" \
    //     --out new-orleans-square-commercial-center-editorial-cover.webp
    image: "/images/covers/new-orleans-square-commercial-center-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/new-orleans-square-commercial-center-vacate-redevelopment-las-vegas",
  },
  {
    slug: "harry-reid-airport-next-era-las-modernization-terminal-1-terminal-3",
    title: "Harry Reid Airport's Next Era LAS Plan: A Rebuilt Terminal 1, Flyovers Between Terminals, and a Survey Locals Can Take",
    dek: "The airport showed its first Next Era LAS concepts to the County Commission on Dec. 15: pier-style concourses at Terminal 1 with up to 14 new gates, Terminal 3 ticketing and baggage changes, and roadway flyovers. What's planned, what's underway, and how to weigh in.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-16",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-NEXT-ERA-LAS-AIRPORT-MODERNIZATION (presented 2026-12-15). No
    // first-party photo of the airport terminals exists, so it carries a
    // generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug harry-reid-airport-next-era-las-modernization-terminal-1-terminal-3 \
    //     --category "Local Feature" --subject "Next Era LAS" \
    //     --out next-era-las-airport-modernization-editorial-cover.webp
    image: "/images/covers/next-era-las-airport-modernization-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/harry-reid-airport-next-era-las-modernization-terminal-1-terminal-3",
  },
  {
    slug: "neon-museum-moving-main-street-stewart-downtown-las-vegas",
    title: "The Neon Museum Is Moving Next to Fremont Street. Here's What We Know So Far",
    dek: "The city, Boyd Gaming and the Neon Museum signed a letter of intent to move the museum to Main Street and Stewart Avenue, half a block from Fremont. Where it's going, why, what stays open, and what still needs council approval.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-15",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary assignment
    // LR-NEON-MUSEUM-RELOCATION-MAIN-STEWART (announced 2026-12-14). No
    // first-party photo of the museum or the Main/Stewart site exists, so it
    // carries a generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug neon-museum-moving-main-street-stewart-downtown-las-vegas \
    //     --category "Local Feature" --subject "Neon Museum Move" \
    //     --out neon-museum-move-downtown-las-vegas-editorial-cover.webp
    image: "/images/covers/neon-museum-move-downtown-las-vegas-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/neon-museum-moving-main-street-stewart-downtown-las-vegas",
  },
  {
    slug: "first-day-hikes-2027-las-vegas-valley-of-fire-ice-age-fossils",
    title: "First Day Hikes Near Las Vegas: What's Canceled and What's Still On for Jan. 1",
    dek: "Updated Dec. 31: Ice Age Fossils and Spring Mountain Ranch canceled over the weather forecast. Valley of Fire's six volunteer-led hikes were still listed for Jan. 1.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-14",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar item
    // LR-NV-STATE-PARKS-FIRST-DAY-HIKES-2027 (condition resolved 2026-12-14:
    // official parks.nv.gov listing now includes Valley of Fire). No
    // first-party photo of these parks exists, so it carries a generated
    // LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug first-day-hikes-2027-las-vegas-valley-of-fire-ice-age-fossils \
    //     --category "Local Feature" --subject "First Day Hikes" \
    //     --out first-day-hikes-2027-las-vegas-editorial-cover.webp
    image: "/images/covers/first-day-hikes-2027-las-vegas-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/first-day-hikes-2027-las-vegas-valley-of-fire-ice-age-fossils",
  },
  {
    slug: "shaquille-oneal-clubhouse-boys-girls-club-lake-mead-lamb-northeast-las-vegas",
    title: "Shaq's New Boys & Girls Club at Lake Mead and Lamb Opens to Kids Jan. 4: What's Inside, What It Costs, How to Sign Up",
    dek: "The $24 million Shaquille O'Neal Clubhouse at 4400 Kell Lane cut its ribbon Dec. 11 and opens to kids Jan. 4, 2027: pre-K, after-school, a Lakers gym, Raiders field and UFC boxing gym. The published prices and how to get on the interest list.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-13",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary
    // LR-SHAQ-CLUBHOUSE-YOUTH-COMPLEX-KELL-LN (bgcsnv.org page, News 3 and
    // Las Vegas Focal read). No first-party photo of the clubhouse exists,
    // so it carries a generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug shaquille-oneal-clubhouse-boys-girls-club-lake-mead-lamb-northeast-las-vegas \
    //     --category "Local Feature" --subject "Shaq Clubhouse" \
    //     --out shaquille-oneal-clubhouse-northeast-las-vegas-editorial-cover.webp
    image: "/images/covers/shaquille-oneal-clubhouse-northeast-las-vegas-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/shaquille-oneal-clubhouse-boys-girls-club-lake-mead-lamb-northeast-las-vegas",
  },
  {
    slug: "spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas",
    title: "Why Spring Mountain Road Is Torn Up Between Rainbow and Decatur, and How Long It Lasts",
    dek: "Clark County started a $5.7 million rebuild of Spring Mountain Road between Rainbow and Decatur on Nov. 30: new pavement, raised medians, driveways, ADA ramps, lighting and signals along the Chinatown corridor. What it means for getting around, and when the county expects it to finish.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-12",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary
    // LR-SPRING-MOUNTAIN-RD-PH2-RAINBOW-DECATUR-CHINATOWN (county project page,
    // notice of construction, 72-hour notice and news releases read). No
    // first-party photo of Spring Mountain Rd exists, so it carries a
    // generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas \
    //     --category "Local Feature" --subject "Spring Mountain Rd" \
    //     --out spring-mountain-road-chinatown-construction-editorial-cover.webp
    image: "/images/covers/spring-mountain-road-chinatown-construction-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas",
  },
  {
    slug: "summerlin-parkway-215-interchange-ramp-shift-las-vegas",
    title: "The Summerlin Parkway Ramp to the Northbound 215 Moves Dec. 17: What's Changing at the Interchange",
    dek: "Clark County closes the old westbound Summerlin Parkway on-ramp to the northbound 215 on Dec. 17 and opens a new one just east of it. What changes, what the $130 million interchange rebuild is building, and how to track closures.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-11",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary
    // LR-CC215-SUMMERLIN-PKWY-INTERCHANGE-RAMP-SHIFT (county project page, ramp
    // exhibit, project sheet and look-aheads read). No first-party photo of
    // the interchange exists, so it carries a generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug summerlin-parkway-215-interchange-ramp-shift-las-vegas \
    //     --category "Local Feature" --subject "215 / Summerlin Pkwy Ramp" \
    //     --out summerlin-parkway-215-ramp-shift-editorial-cover.webp
    image: "/images/covers/summerlin-parkway-215-ramp-shift-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/summerlin-parkway-215-interchange-ramp-shift-las-vegas",
  },
  {
    slug: "charleston-boulevard-storm-drain-arts-district-las-vegas",
    title: "Why Charleston Boulevard Through the Arts District Is Torn Up, and When It Ends",
    dek: "The cone zone on Charleston between Commerce Street and Maryland Parkway is a $49 million City of Las Vegas storm drain project meant to cut downtown flooding. What's going in, where, how long the city expects it to last, and how to get updates.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-10",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary
    // LR-CHARLESTON-STORM-DRAIN-COMMERCE-MARYLAND (city project page, June 2025
    // fact sheet and Aug. 2025 city bulletin read). No first-party photo of
    // the work zone exists, so it carries a generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug charleston-boulevard-storm-drain-arts-district-las-vegas \
    //     --category "Local Feature" --subject "Charleston Storm Drain" \
    //     --out charleston-storm-drain-editorial-cover.webp
    image: "/images/covers/charleston-storm-drain-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/charleston-boulevard-storm-drain-arts-district-las-vegas",
  },
  {
    slug: "blm-affordable-housing-land-sales-flamingo-riley-silver-desert-estates",
    title: "Federal Land for $100 an Acre: The BLM Deals Behind Two Future Affordable Housing Sites in Las Vegas",
    dek: "The BLM proposes selling 10 acres at Flamingo and Riley and 15 acres near Hickam Avenue to the county and city for $100 an acre, for housing for households at or below 80% of area median income. Where they are, what's unknown, and how to comment by Dec. 28 and Jan. 19.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-09",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary
    // LR-BLM-AFFORDABLE-LAND-SALES-FLAMINGO-RILEY-SILVER-DESERT (BLM release,
    // both Federal Register notices and the county project guide read). No
    // first-party photo of either parcel exists, so it carries a generated
    // LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug blm-affordable-housing-land-sales-flamingo-riley-silver-desert-estates \
    //     --category "Local Feature" --subject "Affordable Housing Land" \
    //     --out blm-affordable-housing-land-editorial-cover.webp
    image: "/images/covers/blm-affordable-housing-land-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/blm-affordable-housing-land-sales-flamingo-riley-silver-desert-estates",
  },
  {
    slug: "i-215-westbound-widening-stephanie-to-i-11-henderson",
    title: "I-215 Through Henderson Could Get Another Westbound Lane From Stephanie to I-11. Here's the Plan",
    dek: "Henderson and NDOT propose a new westbound lane, two-lane ramps at Gibson, Stephanie and Lake Mead Parkway, and new sound walls near Gibson. What's planned, the 2027-2028 timeline, and how to comment by Jan. 15.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-08",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary
    // LR-I215-WB-WIDENING-STEPHANIE-I11-HENDERSON (215stephanietoi11.com read
    // 2026-12-08). Image is Mikey's own Aug 2026 drone still of I-215 in
    // Henderson (same as the article hero); exact interchange not confirmed,
    // so it is presented as the corridor, not the project segment.
    image: "/images/editorial/henderson-freeway-interchange-retail-center-aerial.jpg",
    imageAlt:
      "Drone view of I-215 in Henderson with an overpass, fresh grading along the freeway shoulders, a retail center and neighborhoods, and mountains on the horizon.",
    href: "/guides/i-215-westbound-widening-stephanie-to-i-11-henderson",
  },
  {
    slug: "ko-knudson-middle-school-new-campus-st-louis-avenue-las-vegas",
    title: "K.O. Knudson Middle School Could Get a New Campus on St. Louis Avenue. Here's What CCSD Is Proposing",
    dek: "CCSD wants to clear the East St. Louis Avenue swing campus and build a new 195,900-square-foot middle school to replace the 1961 Knudson campus on Atlantic Street. What's planned, the traffic changes, and the Dec. 8 hearing.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-07",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar primary
    // LR-KO-KNUDSON-MIDDLE-SCHOOL-REPLACEMENT-ST-LOUIS (Dec 8 PC agenda +
    // staff report read). No first-party photo of either campus exists, so
    // it carries a generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug ko-knudson-middle-school-new-campus-st-louis-avenue \
    //     --category "Local Feature" --subject "Knudson Middle School" \
    //     --out ko-knudson-middle-school-editorial-cover.webp
    image: "/images/covers/ko-knudson-middle-school-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/ko-knudson-middle-school-new-campus-st-louis-avenue-las-vegas",
  },
  {
    slug: "vegas-loop-downtown-las-vegas-tunnel-expansion",
    title: "The Vegas Loop Just Got Approval to Tunnel Under More of Downtown Las Vegas. Here's Where",
    dek: "The city Planning Commission voted 6-0 to add Grand Central Parkway, West Carson, a Charleston-to-Main stretch and the Sahara corridor to where Loop tunnels may run. What was approved, what wasn't, and where the project stands.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-06",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar fallback #2
    // LR-VEGAS-LOOP-DOWNTOWN-TUNNEL-EXPANSION-2026 (Nov. 10 PC action minutes
    // + staff report read). No first-party photo of these streets exists, so
    // it carries a generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug vegas-loop-downtown-las-vegas-tunnel-expansion \
    //     --category "Local Feature" --subject "Vegas Loop Downtown" \
    //     --out vegas-loop-downtown-editorial-cover.webp
    image: "/images/covers/vegas-loop-downtown-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/vegas-loop-downtown-las-vegas-tunnel-expansion",
  },
  {
    slug: "las-vegas-convention-center-lot-outdoor-events-siegel",
    title: "The Big Empty Lot Between the Strip and the Convention Center Is Approved for Outdoor Events",
    dek: "Clark County voted 7-0 to let a Siegel company use the nearly 10-acre paved lot at Las Vegas Blvd and Convention Center Dr for live entertainment, food-truck events, pop-ups and parking. What's planned, what staff pushed back on, and what's unknown.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-05",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar fallback
    // LR-SIEGEL-LVCC-LOT-FAIRGROUND (Legistar Dec. 2 action + staff report
    // read). No first-party photo of the lot exists, so it carries a
    // generated LVINIT editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug las-vegas-convention-center-lot-outdoor-events-siegel \
    //     --category "Local Feature" --subject "Convention Center Lot" \
    //     --out lvcc-lot-outdoor-events-editorial-cover.webp
    image: "/images/covers/lvcc-lot-outdoor-events-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/las-vegas-convention-center-lot-outdoor-events-siegel",
  },
  {
    slug: "arts-district-robotaxi-charging-yard-main-street-las-vegas",
    title: "A Robotaxi Charging Yard Is Coming to Main Street in the Arts District. Here's What Las Vegas Approved",
    dek: "The City Council voted 7-0 to allow a gated, 24-hour EV charging lot for passenger fleet vehicles between Main and Commerce, north of Charleston. What's planned, what the city required, and what's still unknown.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-04",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-ARTS-DISTRICT-ROBOTAXI-CHARGING-YARD (Dec. 2 action minutes + staff
    // report read). Card image = Mikey's July 2026 Main Street photo
    // (neighborhood context, not the approved lot; the article says so).
    image: "/images/features/downtown-arts-district-main-street-shops.webp",
    imageAlt:
      "Shaded Main Street sidewalk in the Las Vegas Arts District with pedestrians, parked cars and storefronts. Neighborhood context, not the approved charging-yard site.",
    href: "/guides/arts-district-robotaxi-charging-yard-main-street-las-vegas",
  },
  {
    slug: "driverless-uber-las-vegas-motional-robotaxi",
    title: "Driverless Ubers Are Now Live in Las Vegas: How It Works, How to Opt In (or Say No), and What We Still Don't Know",
    dek: "Motional's IONIQ 5 robotaxis now run on Uber in Las Vegas with nobody in the driver's seat. Which rides can match you with one, how to opt in or switch, and what hasn't been published.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-03",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-MOTIONAL-UBER-FULLY-DRIVERLESS-LV (Motional Dec. 2 release read).
    // Card image = LVINIT still of I-15 and the south Strip (context only,
    // no robotaxi shown; the article says so).
    image: "/images/editorial/las-vegas-strip-i15-high-rise-window-view.jpg",
    imageAlt:
      "High-rise window view of I-15 traffic beside Las Vegas Strip resorts including New York-New York and the Luxor pyramid.",
    href: "/guides/driverless-uber-las-vegas-motional-robotaxi",
  },
  {
    slug: "costco-skye-canyon-park-drive-i-11-northwest-las-vegas",
    title: "Is a Costco Coming to Skye Canyon? What's Planned at Skye Canyon Park Drive and I-11, and Why City Staff Say No",
    dek: "A 24-acre shopping center anchored by a store labeled Costco goes to Planning Commission Dec. 8 with a staff denial recommendation. The sticking point is Brent Lane, next to two elementary schools.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-02",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-COSTCO-SKYE-CANYON-I11 (Dec. 8 PC agenda + staff report read). Card
    // image = LVINIT drone still of Sunstone model homes (master plan
    // context, not the shopping center site; the article says so).
    image: "/images/editorial/sunstone-northwest-las-vegas-model-homes-aerial.jpg",
    imageAlt:
      "Aerial view of a new-home model complex at Sunstone in northwest Las Vegas, with graded lots and mountains beyond.",
    href: "/guides/costco-skye-canyon-park-drive-i-11-northwest-las-vegas",
  },
  {
    slug: "northwest-regional-park-log-cabin-el-capitan-las-vegas",
    title: "City Council Approves a 147-Acre Regional Park for Northwest Las Vegas: What's Coming to Log Cabin and El Capitan",
    dek: "City Council approved the Northwest Regional Park's land-use changes and Phase 1 site plan 7-0 on Dec. 16. What Phase 1 includes, from a dog park to an amphitheater, and what isn't settled yet.",
    byline: "LVINIT Editorial",
    date: "December 2026",
    publishedAt: "2026-12-01",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-NORTHWEST-REGIONAL-PARK-LOG-CABIN-EL-CAPITAN (PC minutes + staff
    // report read). Card image = LVINIT drone still near Monument Hills
    // (northwest area context, not the park site; the article says so).
    image: "/images/editorial/monument-hills-new-homes-aerial-desert-mountains.jpg",
    imageAlt:
      "Aerial of new single-story homes with solar panels bordering open desert in northwest Las Vegas, with a mountain range on the horizon.",
    href: "/guides/northwest-regional-park-log-cabin-el-capitan-las-vegas",
  },
  {
    slug: "va-dental-clinic-roseman-henderson-veterans",
    title: "Henderson Now Has a VA Dental Clinic: What Veterans Should Know About the New Clinic at Roseman",
    dek: "VA Southern Nevada opened a five-chair dental clinic for eligible veterans inside Roseman University's dental school on Sunset Way. Where it is, who qualifies and how to ask about an appointment.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-30",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-ROSEMAN-VA-DENTAL-CLINIC-HENDERSON. No LVINIT photography of the
    // clinic yet, so the card renders its designed fallback.
    href: "/guides/va-dental-clinic-roseman-henderson-veterans",
  },
  {
    slug: "west-flamingo-senior-center-expansion-spring-valley-las-vegas",
    title: "West Flamingo Senior Center Just Got Bigger: What Changed for 50+ Residents in Spring Valley",
    dek: "Clark County added about 2,400 square feet and remodeled the interior of the senior center at Flamingo and Jones. What was built, what it offers adults 50 and older, and what's still unconfirmed.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-29",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-WEST-FLAMINGO-SENIOR-CENTER-EXPANSION. No LVINIT photography of the
    // center yet, so the card renders its designed fallback.
    href: "/guides/west-flamingo-senior-center-expansion-spring-valley-las-vegas",
  },
  {
    slug: "beltway-trail-charleston-undercrossing-summerlin-las-vegas",
    title: "The 215 Beltway Trail Now Goes Under Charleston: What Changed for Summerlin Walkers and Riders",
    dek: "Clark County built trail tunnels under Charleston at the 215, so Beltway Trail users no longer cross eight lanes at the interchange. What was built, what it cost and what's still unconfirmed.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-28",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-WESTERN-BELTWAY-TRAIL-CHARLESTON-UNDERCROSSING. No LVINIT photography
    // of the undercrossing yet, so the card renders its designed fallback.
    href: "/guides/beltway-trail-charleston-undercrossing-summerlin-las-vegas",
  },
  {
    slug: "nevada-dmv-silverado-office-henderson-closed-south-las-vegas",
    title: "The Henderson DMV Is Gone. What to Know About Nevada’s New Silverado DMV in the South Valley",
    dek: "Nevada DMV closed its Henderson office and moved it, plus CDL services, into one big new office off Valley View. Where it is, hours, appointments and what you can skip the trip for.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-27",
    category: "Moving Here",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-NV-DMV-SILVERADO-RANCH-OFFICE. No LVINIT photography of the office
    // yet, so the card renders its designed fallback.
    href: "/guides/nevada-dmv-silverado-office-henderson-closed-south-las-vegas",
  },
  {
    slug: "holiday-lights-las-vegas-2026",
    title: "Where to See Holiday Lights in Las Vegas This Year: Glittering Lights, Magical Forest, Ethel M and Enchant",
    dek: "The four big holiday light displays around the valley this season, from the Speedway drive-thru to the $3 Ethel M cactus garden. Dates, hours, what it costs and what to know before you go.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-26",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-HOLIDAY-LIGHTS-GUIDE-2026. No LVINIT photography of the displays yet,
    // so the card renders its designed fallback.
    href: "/guides/holiday-lights-las-vegas-2026",
  },
  {
    slug: "las-vegas-nonfunctional-grass-ban-2027-fines-2028",
    title: "Las Vegas’ Decorative Grass Ban Starts Jan. 1. Fines Wait Until 2028. Here’s Who It Affects",
    dek: "The nonfunctional grass ban still starts Jan. 1, 2027. SNWA backed waiting until 2028 to charge for it. Who's affected (not your front yard), the 2027 waiver deadlines and the rebate.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-25",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-SNWA-NONFUNCTIONAL-TURF-ENFORCEMENT-2028. Card image is a contextual
    // LVINIT photo of a desert-landscaped entry road, not a specific conversion.
    image: "/images/editorial/north-las-vegas-dr-horton-heartland-bay-entry-road.jpg",
    imageAlt:
      "Divided community entry road in North Las Vegas lined with desert shrubs and young trees instead of grass, with new homes and mountains behind.",
    href: "/guides/las-vegas-nonfunctional-grass-ban-2027-fines-2028",
  },
  {
    slug: "ccsd-facility-master-plan-school-consolidations-las-vegas",
    title: "CCSD’s $3.7B School Plan: Which Las Vegas Schools Would Consolidate, Rebuild or Renovate",
    dek: "CCSD's draft facility plan would renovate 19 schools, replace 8 and consolidate 6 from 2027 to 2030. The named schools by area and year, what's not decided, and the Dec. 2 board work session.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-24",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-CCSD-FACILITY-MASTER-PLAN-RECOMMENDATIONS-2026. Card image = the
    // article hero Mikey uploaded (general school scene, not a named campus).
    image: "/images/hero/ccsd-school-facilities-plan-las-vegas.webp",
    imageAlt:
      "A yellow school bus parked at the curb in front of a single-story tan block school building with teal trim and glass doors, with shade trees, palm trees and desert mountains under a blue sky.",
    href: "/guides/ccsd-facility-master-plan-school-consolidations-las-vegas",
  },
  {
    slug: "opportunity-village-northwest-campus-bettys-village-north-las-vegas",
    title: "What’s Being Built at Rome and Thom: Opportunity Village’s $59M Northwest Campus and Betty’s Village North",
    dek: "The project off Decatur and the 215 is Opportunity Village's fourth campus: program space, a thrift boutique, cafe and art gallery, plus 90 homes for adults with and without disabilities. What's planned, and what's still unconfirmed.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-23",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-OPPORTUNITY-VILLAGE-NORTHWEST-CAMPUS-BETTYS-VILLAGE-NORTH. No LVINIT
    // photography of Rome/Thom yet, so the card renders its designed fallback.
    href: "/guides/opportunity-village-northwest-campus-bettys-village-north-las-vegas",
  },
  {
    slug: "binions-horseshoe-sign-neon-museum-relighting-downtown-las-vegas",
    title: "The Binion’s Horseshoe Sign Relights at the Neon Museum Dec. 1. Here’s What It Is and How to See It",
    dek: "The restored 1988 horseshoe that once marked Binion's west entrance at Fremont and 1st gets its lights back in the Neon Boneyard on Giving Tuesday. What was restored, what tickets cost, and what the museum hasn't said yet.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-22",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-BINIONS-HORSESHOE-SIGN-NEON-MUSEUM. No LVINIT photography of the Neon
    // Museum or Fremont Street yet, so the card renders its designed fallback.
    href: "/guides/binions-horseshoe-sign-neon-museum-relighting-downtown-las-vegas",
  },
  {
    slug: "sloan-junction-industrial-master-plan-south-las-vegas",
    title: "What Is ‘Sloan Junction’? Clark County’s Plan for a 774-Acre Industrial Hub at the Valley’s South Edge",
    dek: "Clark County presented a master plan to turn the batch plants and yards around the I-15 Sloan Road exit into a coordinated industrial park. It was received, not adopted. Here's what's in it.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-21",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-SLOAN-JUNCTION-INDUSTRIAL-MASTER-PLAN. No LVINIT photography of the
    // Sloan area yet, so the card renders its designed non-photographic fallback.
    href: "/guides/sloan-junction-industrial-master-plan-south-las-vegas",
  },
  {
    slug: "life-time-durango-opening-southwest-las-vegas",
    title: "Life Time Durango Is Now Open. Here's What's Inside the Big Club Across From IKEA",
    dek: "Life Time's 128,000-square-foot club at Durango and Sunset is open, with indoor and outdoor pools, six indoor pickleball courts, kids space and coworking.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-20",
    category: "Local Feature",
    // Pinned to the top of /guides at Mikey's request (2026-12-03), ahead of
    // the Dec. 14 opening. Remove `pinned` to return it to date order.
    pinned: true,
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-LIFE-TIME-DURANGO. Card image = Mikey's drone photo of the club
    // (same image as the article hero).
    image: "/images/hero/life-time-durango-club-drone-southwest-las-vegas.webp",
    imageAlt:
      "Drone view of the Life Time Durango club in southwest Las Vegas before opening: the stone-and-glass Life Time building with palm trees out front, a new parking lot, and an outdoor pool area with waterslides and shade cabanas, with a freeway, office buildings and mountains beyond under a cloudy sky.",
    href: "/guides/life-time-durango-opening-southwest-las-vegas",
  },
  {
    slug: "mountains-edge-recreation-center-regional-park-phase-ii-southwest-las-vegas",
    title: "Mountain's Edge Is Getting a Rec Center and a Bigger Regional Park. Here's What Clark County Just Approved",
    dek: "Clark County picked CORE Construction for a new Mountain's Edge recreation center and Phase II of Mountain's Edge Regional Park, estimated at $85M to $90M combined.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-19",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-MOUNTAINS-EDGE-REC-CENTER-PARK-PHASE-II. Card image = Mikey's aerial
    // of Mountain's Edge Regional Park (same image as the article hero).
    image: "/images/hero/mountains-edge-regional-park-las-vegas-hero.webp",
    imageAlt:
      "Aerial view of Mountain's Edge Regional Park in southwest Las Vegas: lighted baseball and softball fields, a turf field, a playground, shade structures and parking lots, with open desert, neighborhoods and mountains beyond under a cloudy sky.",
    href: "/guides/mountains-edge-recreation-center-regional-park-phase-ii-southwest-las-vegas",
  },
  {
    slug: "lorenzi-park-tennis-center-central-las-vegas",
    title: "Lorenzi Park Is Getting a $4.9M Tennis Center. Here's What's Being Built",
    dek: "The City of Las Vegas breaks ground Nov. 19 on three new courts, 10 refinished courts and a new clubhouse at Lorenzi Park, renamed the Marty Hennessey Tennis Center.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-18",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-LORENZI-PARK-TENNIS-CENTER. No LVINIT photography of Lorenzi Park
    // yet, so the card renders its designed non-photographic fallback.
    href: "/guides/lorenzi-park-tennis-center-central-las-vegas",
  },
  {
    slug: "iron-mountain-road-extension-decatur-closure-northwest-las-vegas",
    title: "Decatur Is Closed Near Ice Age Fossils State Park: What the Iron Mountain Road Project Means",
    dek: "The City of Las Vegas started a $13.4M Iron Mountain Road extension Nov. 16, fully closing Decatur up to the state park entrance. Detours, phases and the expected 2027 finish.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-17",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-IRON-MOUNTAIN-RD-EXTENSION. No LVINIT photography of the corridor
    // yet, so the card renders its designed non-photographic fallback.
    href: "/guides/iron-mountain-road-extension-decatur-closure-northwest-las-vegas",
  },
  {
    slug: "lee-canyon-2026-27-season-west-bowl-las-vegas",
    title: "Lee Canyon Opens Nov. 20 With a New Chairlift. Here's What's New on Las Vegas's Local Mountain",
    dek: "The ski area up Lee Canyon Road opens Friday, Nov. 20. What the new West Bowl chairlift adds, when the new terrain is expected, and what to know before you drive up.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-16",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar
    // LR-LEE-CANYON-WEST-BOWL-2026. Card image = the article hero, a lift
    // terminal under construction supplied by Mikey (uploaded 2026-11-16,
    // AI-extended horizontally from a source photo; the article notes this).
    // Superseded generated cover deleted.
    image: "/images/hero/lee-canyon-west-bowl-2026-27-hero.webp",
    imageAlt:
      "Ski lift terminal under construction at Lee Canyon with a rocky mountain backdrop.",
    href: "/guides/lee-canyon-2026-27-season-west-bowl-las-vegas",
  },
  {
    slug: "red-rock-legacy-trail-summerlin-las-vegas",
    title: "The First Mile of the Red Rock Legacy Trail Is Open. Here's What You Can Use Now",
    dek: "About a mile of 12-foot paved path now runs west from Charleston and Sky Vista toward Red Rock Canyon. Where to park, where the Red Rock sign moved, and what the other four phases would add.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-15",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar
    // LR-RED-ROCK-LEGACY-TRAIL. Card image = the article hero: an
    // AI-processed version of a Las Vegas Review-Journal photo, uploaded by
    // Mikey 2026-11-16 (the article credits the source and notes the AI
    // processing). Publication cleared by Mikey 2026-11-26. Superseded generated
    // cover deleted.
    image: "/images/hero/red-rock-legacy-trail-cyclists-bridge-hero.webp",
    imageAlt:
      "Cyclists crossing the Red Rock Legacy Trail bridge with mountains behind them.",
    href: "/guides/red-rock-legacy-trail-summerlin-las-vegas",
  },
  {
    slug: "unrivaled-sports-park-freedom-park-east-las-vegas",
    title: "The Old Big League Dreams Fields in East Las Vegas Are Now Unrivaled Sports Park",
    dek: "The replica-ballpark complex at Pecos and Washington reopened Nov. 10 after a renovation the company puts at $6 million. What changed and what's planned for neighborhood families.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-14",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar
    // LR-UNRIVALED-SPORTS-PARK-FREEDOM-PARK. Card image = the article hero, a
    // daytime aerial of the complex supplied by Mikey (uploaded 2026-11-16,
    // edited and extended with AI; the article notes this). Superseded
    // generated cover deleted.
    image: "/images/hero/unrivaled-sports-park-las-vegas-hero.webp",
    imageAlt:
      "Aerial view of Unrivaled Sports Park in Las Vegas with baseball fields and mountains.",
    href: "/guides/unrivaled-sports-park-freedom-park-east-las-vegas",
  },
  {
    slug: "blue-diamond-wash-trail-southwest-las-vegas",
    title: "A Paved Trail Is Coming to the Blue Diamond Wash in Southwest Las Vegas",
    dek: "Clark County is building a 12- to 15-foot paved trail along the wash from Durango Drive to Hualapai Way, with a crossing at Fort Apache. Where it runs and when it should be done.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-13",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar
    // LR-BLUE-DIAMOND-WASH-TRAIL. No first-party photo of the wash corridor
    // exists yet and no library asset shows it, so the card uses a generated
    // LVINIT editorial cover:
    //   node scripts/generate-guide-cover.mjs \
    //     --slug blue-diamond-wash-trail-southwest-las-vegas \
    //     --category "Local Feature" --subject "Blue Diamond Wash Trail" \
    //     --out blue-diamond-wash-trail-editorial-cover.webp
    image: "/images/covers/blue-diamond-wash-trail-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/blue-diamond-wash-trail-southwest-las-vegas",
  },
  {
    slug: "nevada-state-veterans-memorial-thunderbird-northwest-las-vegas",
    title: "The Nevada State Veterans Memorial Has a New Home in Northwest Las Vegas",
    dek: "The 18 bronze statues from outside the old Grant Sawyer state building now stand on a new promenade at Thunderbird Family Sports Complex. What's there, where to find it and why it moved.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-12",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar
    // LR-NV-STATE-VETERANS-MEMORIAL-THUNDERBIRD. No first-party photo of the
    // new site exists yet and no library asset shows it, so the card uses a
    // generated LVINIT editorial cover:
    //   node scripts/generate-guide-cover.mjs \
    //     --slug nevada-state-veterans-memorial-thunderbird-northwest-las-vegas \
    //     --category "Local Feature" --subject "Veterans Memorial" \
    //     --out nevada-state-veterans-memorial-editorial-cover.webp
    image: "/images/covers/nevada-state-veterans-memorial-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/nevada-state-veterans-memorial-thunderbird-northwest-las-vegas",
  },
  {
    slug: "third-street-arts-campus-downtown-las-vegas",
    title: "The Old Downtown Movie Theater on Third Street Is Becoming an Arts Campus",
    dek: "Nonprofit THIRD Street plans a roughly 250-seat studio theatre first, with the city reimbursing up to $4.2 million. What's approved, what isn't, and when it could open.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-11",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar LR-THIRD-STREET-ARTS-HUB.
    // Card image = the article hero, an AI illustration supplied and explicitly
    // approved by Mikey for this story (2026-11-11). Alt text and the article
    // label it as an illustration, not an official rendering.
    image: "/images/hero/third-street-las-vegas-arts-center-exterior-ai-illustration-lvinit.png",
    imageAlt:
      "Illustration (AI-generated, not an official rendering) of a modern arts center with THIRD Street signage, a glass entry and a second-floor terrace at sunset.",
    href: "/guides/third-street-arts-campus-downtown-las-vegas",
  },
  {
    slug: "desert-pines-golf-course-redevelopment-east-las-vegas",
    title: "What's Happening to the Desert Pines Golf Course in East Las Vegas",
    dek: "The course at Bonanza and Pecos closed in July. The City plans about 1,500 mixed-income homes, trails and a job-training center there. What's approved, what isn't, and the timeline.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-10",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar LR-DESERT-PINES-EAST-LV.
    // Card image = the article hero, an aerial of the Desert Pines course
    // supplied by Mikey (uploaded 2026-11-10). Superseded generated cover deleted.
    image: "/images/hero/desert-pines-golf-course-las-vegas-lvinit-hero.png",
    imageAlt:
      "Aerial view of the Desert Pines golf course in East Las Vegas, with ponds, pine trees and cart paths, a freeway and neighborhoods beyond, and mountains on the horizon.",
    href: "/guides/desert-pines-golf-course-redevelopment-east-las-vegas",
  },
  {
    slug: "clark-county-short-term-rental-license-2027",
    title: "Clark County STR Applications Reopen January 2027: New Rules, Dates & Who Qualifies",
    dek: "The lottery is gone and license appointments start Jan. 5, 2027, but the 1,000-foot rule stays. Key dates, fees, and who can actually qualify in unincorporated Clark County.",
    byline: "Mikey Del Rosario",
    date: "November 2026",
    publishedAt: "2026-11-10",
    category: "Homeowner Guide",
    // Sourced from Ordinance No. 5427 (Legistar 26-2339), county code, and
    // the federal court record. Hero/card: LVINIT Media Image Library still
    // from Mikey's own drone footage (location unspecified, so the alt names
    // no place). Library `usage` is recorded only after this goes live.
    image:
      "/images/editorial/las-vegas-valley-residential-neighborhood-aerial-mountain-backdrop.jpg",
    imageAlt:
      "Aerial view of tile-roofed single-family homes and townhomes on curving streets in the Las Vegas Valley, with mountains on the horizon at golden hour.",
    href: "/guides/clark-county-short-term-rental-license-2027",
  },
  {
    slug: "zillow-down-payment-assistance-nevada",
    title: "Zillow Launches Down Payment Assistance: What Nevada Buyers Need to Know",
    dek: "Zillow Home Loans can now cover up to 3.5% of an FHA down payment, and Nevada is included. Who qualifies, the five-year forgiveness rules, and what you still pay.",
    byline: "Mikey Del Rosario",
    date: "October 2026",
    publishedAt: "2026-10-28",
    category: "Buyer Guide",
    // Buyer news on Zillow's October 28, 2026 launch, sourced only from
    // Zillow's public pages. Hero and card image supplied by Mikey
    // (uploaded 2026-10-28); not a Media Image Library file.
    image: "/images/hero/zillow-down-payment-assistance-nevada-hero.png",
    imageAlt:
      "Smiling woman in a green sweater looking at her phone, next to a graphic reading: Your down payment, covered up to 3.5%. That's 14k on a $400k home.",
    href: "/guides/zillow-down-payment-assistance-nevada",
  },
  {
    slug: "closing-costs-las-vegas-buyers",
    title: "Closing Costs When Buying a Home in Las Vegas: What to Expect",
    dek: "What closing costs are made of, how Clark County's $2.55 per $500 transfer tax works, and how to check the real numbers on your Loan Estimate and Closing Disclosure.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-15",
    category: "Buyer Guide",
    // Cluster C (cluster map queue #8). Hero is a Media Image Library still.
    image: "/images/editorial/inspirada-henderson-townhomes-retail-center-aerial.jpg",
    imageAlt:
      "Aerial of townhomes beside a new shopping center in Inspirada, Henderson, with open desert and the distant Las Vegas Strip skyline.",
    href: "/guides/closing-costs-las-vegas-buyers",
  },
  {
    slug: "aries-henderson",
    title: "Aries Henderson: What Buyers Should Know About Henderson's New Community",
    dek: "An old manganese mine in east Henderson is becoming a master plan of about 3,000 homes. The cleanup, what's for sale now, the costs past the base price, and who it actually fits.",
    byline: "Mikey Del Rosario",
    date: "October 2026",
    publishedAt: "2026-10-11",
    category: "Local Feature",
    // Video companion to "This Used to Be a Mine. Now Henderson Is Building
    // 3,000 Homes Here" (youtube.com/watch?v=I1bWPO4q3FY, 2026-10-08).
    // Cluster D, under the Henderson pillar. Card image is the page's hero: a
    // still from Mikey's own Aries footage (DJI_20261006120830_0175_D),
    // never used before on LVINIT.
    image: "/images/hero/aries-henderson-monument-sign-mountains.webp",
    imageAlt:
      "The Aries monument sign at the community entrance in east Henderson, with new landscaping in front and desert mountains behind it under a blue sky.",
    href: "/guides/aries-henderson",
  },
  {
    slug: "hoa-fees-las-vegas-what-to-check",
    title: "HOA Fees in Las Vegas: What to Check Before You Make an Offer",
    dek: "What HOA dues pay for, how master and sub-associations stack, and how Nevada's resale package and 5-day cancellation window give you time to read the paperwork.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-11",
    category: "Buyer Guide",
    // Cluster C (cluster map queue #7). Hero is a Media Image Library still.
    image: "/images/editorial/lake-las-vegas-golf-course-homes-mountains-aerial.jpg",
    imageAlt:
      "Aerial over the lake at Lake Las Vegas toward a golf fairway, rows of homes and rugged desert mountains.",
    href: "/guides/hoa-fees-las-vegas-what-to-check",
  },
  {
    slug: "sids-and-lids-las-vegas-home-buyers",
    title: "SIDs and LIDs in Las Vegas: The Assessment Some Buyers Don't See Coming",
    dek: "What a Special Improvement District assessment is, why it is billed apart from property tax, and how to look up a parcel before you make an offer.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-17",
    category: "Buyer Guide",
    // Cluster C (cluster map queue #13). Hero is a Media Image Library still
    // (generic Southwest Las Vegas arterial view; no SID is depicted).
    image: "/images/editorial/southwest-las-vegas-shopping-center-mountains-aerial.jpg",
    imageAlt:
      "Aerial of a shopping center and wide road in southwest Las Vegas with neighborhoods and mountains in the distance.",
    href: "/guides/sids-and-lids-las-vegas-home-buyers",
  },
  {
    slug: "las-vegas-housing-market",
    title: "Las Vegas Housing Market: Prices, Inventory and Sales Right Now",
    dek: "The single-family median slipped to $470,000 in September, about 4% under the May-June record, while sales fell and supply grew. The latest LVR numbers and what they mean for buyers, sellers and owners. Updated in place.",
    byline: "Mikey Del Rosario",
    date: "October 2026",
    publishedAt: "2026-10-07",
    category: "Market Watch",
    // Evergreen housing-market hub (D2, cluster map queue #5), updated in
    // place monthly; no default monthly URLs. Hero and card use Mikey's own
    // drone photo, unique to this page (no image is reused).
    image: "/images/hero/las-vegas-suburban-homes-mountains-aerial-drone.webp",
    imageAlt:
      "Aerial drone view of a Las Vegas suburban neighborhood: rows of tile-roofed homes and curving streets in the foreground, open desert beyond, and a mountain range under a blue sky with scattered clouds.",
    href: "/guides/las-vegas-housing-market",
  },
  {
    slug: "las-vegas-mortgage-rates",
    title: "Las Vegas Mortgage Rates: Where They Are and What They Do to Your Payment",
    dek: "Freddie Mac's 30-year average rose to 7.40% the week of October 8, 2026, the highest since November 2023. The latest print, eight weeks of history, and the payment math on a Las Vegas loan. Updated in place.",
    byline: "Mikey Del Rosario",
    date: "October 2026",
    publishedAt: "2026-10-05",
    category: "Market Watch",
    // Evergreen rates page (D1, cluster map queue #4), updated in place; no new
    // dated rate URLs. Card image is Mikey's existing Las Vegas residential
    // aerial, reused from the repo; no new asset.
    image: "/images/hero/las-vegas-residential-neighborhood-aerial-drone.webp",
    imageAlt:
      "Aerial drone view of a Las Vegas residential neighborhood, with rows of tile-roofed tract homes, rooftop solar panels, and desert mountains under a blue sky in the background.",
    href: "/guides/las-vegas-mortgage-rates",
  },
  {
    slug: "buying-new-construction-las-vegas",
    title: "Buying New Construction in Las Vegas: How It Works",
    dek: "The sales office, bringing your own agent, incentives versus price cuts, lot premiums, the design center, phases, HOA and SID/LID, and inspection. How the process works, so you know the rules before the first model-home visit.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-03",
    category: "Buyer Guide",
    // Cluster D pillar (docs/LVINIT_CONTENT_CLUSTER_MAP.md). Covers HOW buying
    // new construction works; the "should I?" question stays with
    // /guides/new-build-vs-resale-las-vegas. Card image is Mikey's own photo of
    // the Landings at Sandstone model row (confirmed his, see the Sandstone
    // entry), reused from the repo; no new asset.
    image: "/images/hero/landings-at-sandstone-model-homes-strip-view-hero.webp",
    imageAlt:
      "Three two-story model homes at Landings at Sandstone in North Las Vegas, with graded lots, the Las Vegas Strip, and mountains on the horizon",
    href: "/guides/buying-new-construction-las-vegas",
  },
  {
    slug: "is-las-vegas-a-buyers-market",
    title: "Is Las Vegas a Buyer's Market Right Now?",
    dek: "More homes are sitting, sellers are negotiating, and builders are leaning on incentives. The catch is a mortgage rate above 7%. What buyers can negotiate, how to weigh the payment, and when waiting makes sense.",
    byline: "Mikey Del Rosario",
    date: "October 2026",
    publishedAt: "2026-10-01",
    category: "Buyer Guide",
    // Evergreen buyer-leverage guide and companion to Mikey's video "The Las
    // Vegas Housing Market Finally Shifted… But There's a Catch"
    // (youtube.com/watch?v=aMeXy1frj-o, published 2026-09-30). Updated in
    // place as new data lands; see the page's header comment for sourcing and
    // for how it stays distinct from the future housing-market and rates hubs.
    // Card image is a real, Mikey-owned drone frame (the page's hero), from
    // C:\LVINIT\Images and previously unused on LVINIT.
    image:
      "/images/hero/west-summerlin-new-and-established-homes-aerial-drone.webp",
    imageAlt:
      "Aerial drone view over newer homes on the west side of Summerlin in Las Vegas: finished modern homes with rooftop solar in the foreground, homes still under construction behind them, and established neighborhoods running toward the Red Rock escarpment.",
    href: "/guides/is-las-vegas-a-buyers-market",
  },
  {
    slug: "moving-to-las-vegas",
    title: "Moving to Las Vegas: Where to Start",
    dek: "Pick the part of the valley before you pick the house. The order I'd tackle a move in, with the LVINIT guide that goes deep on each step.",
    byline: "Mikey Del Rosario",
    date: "October 2026",
    publishedAt: "2026-10-01",
    category: "Moving Here",
    // Real Mikey-owned valley-wide residential aerial, also the hero on the
    // down-payment and August price guides. Valley-wide hub, so the alt text
    // makes no specific-neighborhood claim.
    image: "/images/hero/las-vegas-residential-neighborhood-aerial-drone.webp",
    imageAlt:
      "Aerial drone view of a Las Vegas residential neighborhood, with rows of tile-roofed tract homes, rooftop solar panels, and desert mountains under a blue sky in the background.",
    href: "/guides/moving-to-las-vegas",
  },
  {
    slug: "wayne-newton-casa-de-shenandoah-redevelopment",
    title:
      "Wayne Newton's Casa de Shenandoah Could Become a 77-Home Neighborhood",
    dek: "A Las Vegas homebuilder wants to turn the entertainer's 39.5-acre former estate into 77 single-family lots around its existing lake. What's actually confirmed, what isn't yet, and where the property really sits.",
    byline: "LVINIT Editorial",
    date: "September 2026",
    publishedAt: "2026-09-27",
    category: "Local Feature",
    // Built via the autonomous scheduled editorial-publishing routine. Topic
    // selection: checked lib/content.ts and /guides first — mortgage rates
    // (three installments already live), Gholson Landing, and Sandstone were
    // all already covered and explicitly excluded. A fresh Freddie Mac PMMS
    // print (7.03% for the week of Sept 24, 2026, the first weekly average
    // above 7% since Jan 2025) was found and considered, but a fourth
    // mortgage-rate installment in three weeks was judged too repetitive, so
    // this genuinely new, well-corroborated story was published instead: Las
    // Vegas Review-Journal (Eli Segall) plus independent corroboration from
    // KLAS/8 News Now and Hoodline — see the article's own header comment for
    // full sourcing notes and what's attributed to a single outlet only.
    //
    // IMAGERY — Updated 2026-09-28: Mikey supplied a real photograph of the
    // estate (Wikimedia Commons, Ken Lund, CC BY-SA 2.0, verified via the
    // photo's own Wikipedia caption and Commons file page — see the article's
    // own header comment for the full note and why a second supplied photo,
    // sourced to a travel blog with no reuse license, was left out). Genuine
    // photograph, so no imageMode override. Superseded generated cover
    // (covers/casa-de-shenandoah-editorial-cover.webp) deleted.
    image: "/images/hero/casa-de-shenandoah-estate-aerial-hero.webp",
    imageAlt:
      "Aerial view from a departing airplane of Wayne Newton's Casa de Shenandoah estate, showing the mansion, ponds, and grounds surrounded by the Las Vegas Valley, May 2015",
    href: "/guides/wayne-newton-casa-de-shenandoah-redevelopment",
  },
  {
    slug: "gholson-landing-affordable-housing-east-las-vegas",
    title: "Gholson Landing Just Opened 121 Affordable Apartments in East Las Vegas",
    dek: "A $32 million community named for a man who once lived in public housing himself opened this week at 2601 Sunrise Ave. Who it's actually for, what's inside, and how it fits the valley's bigger affordability story.",
    byline: "LVINIT Editorial",
    date: "September 2026",
    publishedAt: "2026-09-25",
    category: "Local Feature",
    // Built via the autonomous scheduled editorial-publishing routine. Topic
    // selection: explicitly told NOT to add a third mortgage-rate piece this
    // run (two open PRs already cover that thread), so a fresh, non-
    // duplicative, well-corroborated story was researched instead — see the
    // article's own header comment for full sourcing notes (Fox5 Vegas x2,
    // KTNV, RJ headline-corroborated, The Michaels Organization, Nevada
    // Housing Division).
    //
    // IMAGERY — originally shipped with a generated LVINIT editorial cover
    // because C:\LVINIT\Images was unreachable from that cloud session and
    // no repo photography depicted this specific site. On 2026-09-25, Mikey
    // uploaded a real photograph of the property he found online (via
    // GitHub web upload) and asked that it be used as the hero; used here as
    // the card image too, same as the sandstone-tule-springs precedent. This
    // is genuine photography, not Mikey's own and not AI-generated — not
    // independently confirmed as to original source — so `imageMode` is left
    // unset ("photo"). The hero carries a visible "Photo note" credit
    // stating plainly it wasn't captured by Mikey/LVINIT, per the same
    // no-fabricated-attribution rule as the KB Home imagery elsewhere on the
    // site. The superseded generated cover
    // (public/images/covers/gholson-landing-editorial-cover.webp) is deleted
    // since nothing references it anymore.
    image: "/images/hero/gholson-landing-affordable-housing-hero.webp",
    imageAlt:
      "Straight-on view of a three-story stucco apartment building at Gholson Landing with red front doors, private balconies, new landscaping, blue benches, and a lawn in the foreground",
    href: "/guides/gholson-landing-affordable-housing-east-las-vegas",
  },
  {
    slug: "las-vegas-mortgage-rates-19-month-high",
    title: "Mortgage Rates Just Hit Their Highest Point Since January 2025",
    dek: "Freddie Mac's official average jumped to 6.95% the week of September 17, 2026 — a bigger one-week move than any before it in this run-up, and the highest print in 19 months. Daily trackers already had it back above 7% by September 22.",
    byline: "Mikey Del Rosario",
    date: "September 2026",
    publishedAt: "2026-09-23",
    category: "Market Watch",
    // Built via the autonomous scheduled editorial-publishing routine, the
    // direct sequel to las-vegas-mortgage-rates-approach-7-percent
    // (published 2026-09-17, week-of-Sept-10 print at 6.76%). Fresh,
    // well-corroborated news, independently re-verified this run: Freddie
    // Mac's PMMS put the 30-year fixed average at 6.95% for the week of
    // September 17, 2026 (up from 6.76%, its biggest one-week jump in this
    // run-up), independently corroborated as a "highest since Jan. 30,
    // 2025" (~19-month) print by AP wire coverage (Alex Veiga, carried on
    // the Arkansas Democrat-Gazette) and CNBC. Daily trackers (NerdWallet,
    // Forbes Advisor, Mortgage Daily, Nadlan Capital Group) independently
    // put the 30-year back at ~7.02%-7.04% on Sept 22, 2026. Reuses the
    // already-sourced LVR August 2026 local price figure ($475,000 median)
    // rather than re-deriving it; no LVR September report exists yet.
    // Central payment-math example ($475,000 loan, 6.76% vs 6.95% vs the
    // Sept 22 daily rate) is independently computed and clearly labeled
    // hypothetical. No rate forecast anywhere in the piece. A financing-cost
    // topic, not a place, so no repo photography fits; C:\LVINIT\Images
    // (a Windows path) was confirmed unreachable from this Linux cloud
    // session (no /mnt/c mount). Originally carried a generated LVINIT
    // editorial cover and a photoless StoryHero.
    //
    // Updated 2026-09-25: Mikey supplied an AI-generated image directly
    // ("Mortgage Rates 9-17-26.jpg" via GitHub upload — confirmed
    // AI-generated, not a real photo of any actual Las Vegas neighborhood),
    // now used as both the StoryHero and this card image
    // (hero/las-vegas-mortgage-rates-19-month-high-hero.webp), with a
    // visible on-page disclosure banner and no Mikey photo credit.
    // imageMode stays "editorial-cover" so the card renders it honestly as
    // a graphic, not a claimed photograph — same convention as the two
    // prior mortgage-rates pieces' AI hero graphics. Superseded generated
    // cover deleted.
    image: "/images/hero/las-vegas-mortgage-rates-19-month-high-hero.webp",
    imageMode: "editorial-cover",
    href: "/guides/las-vegas-mortgage-rates-19-month-high",
  },
  {
    slug: "henderson-sport-and-social",
    title: "Henderson Sport & Social: Full Tour, Prices, Hours & What to Know Before Visiting",
    dek: "A firsthand walkthrough of West Henderson's 180,000-square-foot sports and entertainment complex: bowling and pass prices, memberships, hours, Child Watch rules, and whether you need a membership at all.",
    byline: "Mikey Del Rosario",
    date: "September 2026",
    // publishedAt stays the original 2026-09-19 publication date (must match
    // StoryMeta.datePublished). REBUILT 2026-10-15 as an evergreen visitor
    // guide and moved from /guides/henderson-sport-social-grand-opening (now a
    // 301 in next.config.mjs) — see the page header comment. Card image is
    // Mikey's own Oct. 14, 2026 exterior photo (genuine photo, no imageMode).
    publishedAt: "2026-09-19",
    category: "Local Feature",
    image:
      "/images/hero/henderson-sport-and-social-exterior-entrance-signage-st-rose-parkway.webp",
    imageAlt:
      "The navy-blue entrance wing of Henderson Sport & Social with large HENDERSON SPORT & SOCIAL lettering, the 3375 St. Rose Pkwy address and a COMPETE banner, under a clear blue sky in West Henderson",
    href: "/guides/henderson-sport-and-social",
  },
  {
    slug: "las-vegas-mortgage-rates-approach-7-percent",
    title: "Mortgage Rates Kept Climbing. Daily Trackers Already Show 7%.",
    dek: "Freddie Mac's official weekly average climbed to 6.76% the week of September 10, 2026 — its highest since June 2025 — and faster daily trackers already had the 30-year fixed at 7% by September 16. Here's what changed since our last update.",
    byline: "Mikey Del Rosario",
    date: "September 2026",
    publishedAt: "2026-09-17",
    category: "Market Watch",
    // Built via the autonomous scheduled editorial-publishing routine, the
    // direct sequel to las-vegas-mortgage-rates-september-2026 (published
    // 2026-09-07, week-of-Sept-3 print at 6.71%). Fresh, well-corroborated
    // news, independently re-verified this run: Freddie Mac's own PMMS
    // (freddiemac.com/pmms + /archive) shows three straight weekly increases
    // since an Aug 20 low (6.65% -> 6.66% -> 6.71% -> 6.76%), the 6.76% print
    // for the week of Sept 10, 2026 independently corroborated as "highest
    // since June 2025" (Bloomberg) / "over 14 months" (WTOP). Faster daily
    // trackers (Zillow data cited by NerdWallet and Norada Real Estate) had
    // the 30-year effectively at the 7% line by Sept 16, 2026 — deliberately
    // NOT mixed with Mortgage News Daily's own, more volatile daily figure,
    // to avoid implying three different methodologies disagree on one
    // number. Also covers the Fed's Sept 16, 2026 quarter-point hike to
    // 3.75%-4% (first in 3+ years, per CNBC) as backdrop context only —
    // explicitly NOT framed as the cause of a climb that predates the
    // meeting by three weeks. Local price context reuses the already-sourced
    // $475,000 August 2026 LVR median rather than re-deriving it. No rate
    // forecast anywhere in the piece.
    //
    // A financing-cost topic, not a place, so no repo photography fits, and
    // C:\LVINIT\Images (a Windows path) is not reachable from this Linux
    // cloud session — confirmed this run (no /mnt/c mount exists). Carries a
    // generated LVINIT editorial cover as the card image only; the story's
    // own StoryHero originally shipped photoless (see git history). Updated
    // 2026-09-17: Mikey supplied an AI-generated image directly (confirmed
    // AI-generated, not a real photo of any actual Las Vegas neighborhood),
    // now used as both the StoryHero and this card image, with a visible
    // on-page disclosure banner and no Mikey photo credit. imageMode stays
    // "editorial-cover" so the card renders it honestly as a graphic, not a
    // claimed photograph — same convention as the prior mortgage-rates
    // piece's AI hero graphic and the Fiesta Henderson concept illustration.
    image: "/images/hero/las-vegas-mortgage-rates-valley-homes.webp",
    imageMode: "editorial-cover",
    href: "/guides/las-vegas-mortgage-rates-approach-7-percent",
  },
  {
    slug: "water-street-district-henderson",
    title:
      "Henderson's Water Street District Just Survived a Bankruptcy. Here's What's Actually There Now",
    dek: "The Watermark, downtown Henderson's biggest new building, went bankrupt, got rescued, opened, and then went into foreclosure anyway. It's open again under new ownership. Here's the honest state of Water Street.",
    byline: "LVINIT Editorial",
    date: "September 2026",
    publishedAt: "2026-09-15",
    category: "Local Feature",
    // Built via the autonomous scheduled editorial-publishing routine. No
    // fresh, corroborated breaking story cleared the 24-72h sourcing bar this
    // run, so the routine filled a genuine, explicitly flagged content gap
    // instead: docs/PROJECT_STATE.md's "Future Neighborhood Pages" section
    // names the Water Street District as one of three strongest remaining
    // Henderson child-guide candidates, already written up (unlinked) in the
    // Henderson pillar's own community roster. See the page file's own
    // header comment for the full source list — the central hook (The
    // Watermark's 2021 loan -> 2024 bankruptcy -> Feb. 2025 rescue -> 2026
    // foreclosure -> new ownership) is cross-checked across ACRES Capital's
    // own transaction page, KTNV, Fox5 Vegas, The Real Deal, and multiple
    // independent search passes on a Las Vegas Review-Journal piece that
    // returned HTTP 403 on every direct WebFetch attempt this run.
    //
    // Mikey supplied his own Water Street District photos directly
    // afterward, superseding the run's original generated-cover fallback
    // (deleted; nothing references it anymore). Card image reuses the same
    // gateway-arch photo as the page's StoryHero — see that file's IMAGERY
    // note for the Sharp processing and provenance. Also surfaces this guide
    // on the homepage "Latest from LVINIT" feed (newest three entries).
    image: "/images/hero/water-street-district-henderson-gateway-sign-hero.webp",
    imageAlt:
      "The Water Street District gateway arch spanning South Water Street in downtown Henderson",
    href: "/guides/water-street-district-henderson",
  },
  {
    slug: "fiesta-henderson-redevelopment",
    title:
      "The Fiesta Henderson Site Finally Has a Plan. Here's What's Real, and What Isn't Yet",
    dek: "Henderson and a California developer unveiled plans for a youth sports complex, hotel, and retail on the 35-acre former Fiesta Henderson casino site. Here's what's actually confirmed, and what's still just a concept.",
    byline: "LVINIT Editorial",
    date: "September 2026",
    publishedAt: "2026-09-13",
    category: "Local Feature",
    // Built via the autonomous scheduled editorial-publishing routine, on a
    // genuine story independently verified this run via direct fetch of the
    // primary reporting: the Las Vegas Review-Journal (Eli Segall) and Las
    // Vegas Sun (Hillary Davis) both filed from the same Sept 8, 2026 news
    // conference where Henderson and Agora Realty & Management unveiled a
    // conceptual plan for a youth sports complex, hotel, and retail on the
    // 35-acre former Fiesta Henderson site. Follows through on LVINIT's own
    // Henderson pillar guide, whose Development Watch section already
    // flagged this site as "planned" and anticipated an announcement "in
    // fall 2026." A $108M total-cost figure circulating in some radio-
    // aggregator headlines was deliberately not used — it directly
    // contradicts Agora's own on-the-record statement that costs are still
    // being worked out, and wasn't in either primary source. No repo
    // photography depicts this specific, still-vacant site (an empty lot
    // with a standing parking garage), and C:\LVINIT\Images wasn't reachable
    // from this cloud session, so it originally carried a generated LVINIT
    // editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug fiesta-henderson-redevelopment \
    //     --category "Local Feature" --subject "Fiesta Henderson Site" \
    //     --out fiesta-henderson-editorial-cover.webp
    // On 2026-09-13, per Mikey's explicit request, the card was switched to
    // match the story's own hero: the AI-generated concept illustration he
    // supplied (see the page's IMAGERY comment for the disclosure this
    // required on the article itself). `imageMode` stays "editorial-cover"
    // — same convention already used for the mortgage-rates guide's AI hero
    // graphic — so the card renders it honestly as a graphic (empty alt)
    // rather than a claimed photograph. The superseded generated-cover file
    // is removed since nothing references it anymore.
    image: "/images/features/fiesta-henderson-ai-concept-illustration.webp",
    imageMode: "editorial-cover",
    href: "/guides/fiesta-henderson-redevelopment",
  },
  {
    slug: "sandstone-tule-springs-north-las-vegas",
    title:
      "Sandstone at Tule Springs: KB Home Opens a 1,500-Home North Las Vegas Community",
    dek: "KB Home just opened first-phase sales on a nearly 300-acre master plan in North Las Vegas's Tule Springs area, with homes from the high $300,000s \u2014 well under the valley's $475,000 resale median. What's built, what's still coming, and what to weigh before you buy.",
    byline: "LVINIT Editorial",
    date: "September 2026",
    publishedAt: "2026-09-11",
    category: "Local Feature",
    // Built via the autonomous scheduled editorial-publishing routine, on
    // fresh news independently verified this run: KB Home's own press
    // release (PR Newswire, Sept 4, 2026) for the community/sub-community
    // structure, acreage, home count, amenities, and attributed quote;
    // independently corroborated by the Las Vegas Review-Journal (Eli
    // Segall, Sept 8, 2026), which also supplied the late-2024 land-purchase
    // figures from property records; per-sub-community pricing/size details
    // confirmed directly on KB Home's own community pages
    // (landings-at-sandstone-at-tule-springs,
    // reserves-at-sandstone-at-tule-springs). A stray "$535,000 median new
    // home price" figure surfaced in one fetch of the RJ piece's market
    // context but didn't reconcile with LVINIT's already-published
    // $581,930 July 2026 new-construction median, so it was deliberately
    // left out rather than publishing two conflicting numbers for the same
    // metric; this piece compares Sandstone's pricing only to the
    // already-verified $475,000 valley-wide resale median instead.
    //
    // IMAGERY — originally carried a generated LVINIT editorial cover because
    // C:\LVINIT\Images wasn't reachable from that cloud session and no repo
    // photography depicted this specific site. On 2026-09-14, Mikey uploaded
    // five real images pulled directly from KB Home's own site (via GitHub
    // web upload) and asked that the community photo be used as both hero
    // and card, with the rest placed inline in the article. This one is KB
    // Home's own model-home elevations photo/rendering for this exact
    // community — genuine imagery, not Mikey's own photography and not
    // AI-generated, so `imageMode` is left unset ("photo"). The hero and
    // every inline placement on the page carry a visible "Photo: KB Home"
    // credit so nothing implies Mikey captured it, per his explicit
    // instruction. The superseded generated cover
    // (public/images/covers/sandstone-tule-springs-editorial-cover.webp) is
    // deleted since nothing references it anymore.
    // On 2026-09-25 hero + card were swapped to Mikey's own photo of the
    // Landings model row (he confirmed he shot it), replacing the KB Home image.
    image: "/images/hero/landings-at-sandstone-model-homes-strip-view-hero.webp",
    imageAlt:
      "Three two-story model homes at Landings at Sandstone in North Las Vegas, with graded lots, the Las Vegas Strip, and mountains on the horizon",
    href: "/guides/sandstone-tule-springs-north-las-vegas",
  },
  {
    slug: "new-build-vs-resale-las-vegas",
    title: "New Build vs Resale in Las Vegas: Which Should You Buy?",
    dek: "Two Las Vegas homes can carry the same price and still be very different deals. What a builder's price does and doesn't include, how incentives change the monthly number, what a resale already paid for, and how to compare the two honestly.",
    byline: "Mikey Del Rosario",
    date: "September 2026",
    publishedAt: "2026-09-10",
    category: "Buyer Guide",
    // The companion piece to Mikey's video of the same name
    // (youtube.com/watch?v=2w-zkNv5Ta4, published 2026-09-09). Not a
    // transcript: the page adds the Las Vegas ownership mechanics the
    // five-minute video has no room for, and cites LVINIT's own already-
    // verified local price data rather than re-deriving it.
    //
    // Card image is a real, Mikey-owned drone frame, and the same file the
    // page uses as its hero and its StoryMeta image. Every photo on this
    // article was chosen from C:\LVINIT\Images specifically because it was
    // not already published anywhere else on LVINIT, so the piece has its own
    // visual identity. The video's own title card lives at
    // /images/video-new-build-vs-resale-las-vegas.webp and is used ONLY as
    // the click-to-play poster on the page — it is a title card, not
    // photography, and is deliberately not used as the card image here.
    image:
      "/images/hero/summerlin-established-neighborhood-red-rock-aerial-drone.webp",
    imageAlt:
      "Aerial drone view over an established Las Vegas neighborhood of tile-roofed homes with grown-in trees and a green golf corridor, the 215 Beltway running across the foreground and the Red Rock escarpment and La Madre range on the horizon.",
    href: "/guides/new-build-vs-resale-las-vegas",
  },
  {
    slug: "summerlin-vs-henderson-vs-southwest-las-vegas",
    title: "Summerlin vs Henderson vs Southwest Las Vegas",
    dek: "A master-planned community, an entire incorporated city, and a name locals use for a stretch of county with no boundary. Compared honestly on money, location, new construction, parks and what each one actually costs to own.",
    byline: "Mikey Del Rosario",
    date: "September 2026",
    publishedAt: "2026-09-10",
    category: "Comparisons",
    // The companion piece to Mikey's three-way comparison video, and the third
    // corner of the comparison cluster (the Summerlin/Henderson and
    // Henderson/Southwest pairings were already live).
    //
    // Card image is Mikey's own video title card, deliberately: this article's
    // hero is the photoless editorial treatment, because every strong frame in
    // the photo library belongs to one of the three areas and leading with any
    // one of them made an equal three-way comparison look like a piece about
    // that area. The title card is itself a three-area visual, so the card and
    // the social preview stay balanced. Same file the page uses as its
    // StoryVideo poster and its StoryMeta image.
    image: "/images/video-summerlin-henderson-southwest-where-would-you-live.webp",
    imageAlt:
      "Title card for the LVINIT video comparing Summerlin, Henderson and Southwest Las Vegas, with one photo from each of the three areas.",
    href: "/guides/summerlin-vs-henderson-vs-southwest-las-vegas",
  },
  {
    slug: "las-vegas-home-prices-august-2026",
    title:
      "Las Vegas Home Prices Dipped Again in August 2026 — And Fewer Homes Are Selling",
    dek: "LVR's August 2026 report puts the median single-family price at $475,000, a second straight monthly decline. This time single-family homes are taking longer to sell too, not just condos.",
    byline: "Mikey Del Rosario",
    date: "September 2026",
    publishedAt: "2026-09-09",
    category: "Market Watch",
    // Built via the autonomous scheduled editorial-publishing routine, on
    // fresh news independently verified this run: Las Vegas Realtors'
    // August 2026 housing report, carried in full text by Nevada Business
    // Magazine (published Sept 8, 2026, fetched independently twice with
    // identical figures). LVR's own site (lasvegasrealtor.com) returned
    // HTTP 429 on every attempt this run and could not be reached directly;
    // no second full-text 2026 carrier (RJ/Fox5/Sun) turned up in search —
    // see the fact-discipline comment atop the page file for how the
    // reported YoY percentages were independently cross-checked against
    // separately reported August 2025 baseline dollar figures. Real Mikey-
    // owned photography exists for this valley-wide topic (no unique photo
    // could exist for a monthly statistics release), so this reuses the
    // already-approved Las Vegas residential aerial drone photo already
    // live on the down-payment-assistance guide, rather than a generated
    // cover or the July piece's own card photo (kept distinct so the two
    // cards don't look identical on /guides).
    image: "/images/hero/las-vegas-residential-neighborhood-aerial-drone.webp",
    imageAlt:
      "Aerial drone view of a Las Vegas residential neighborhood, with rows of tile-roofed tract homes, rooftop solar panels, and desert mountains under a blue sky in the background.",
    href: "/guides/las-vegas-home-prices-august-2026",
  },
  {
    slug: "las-vegas-mortgage-rates-september-2026",
    title:
      "Mortgage Rates Just Hit a 13-Month High — What It Means for Las Vegas Buyers",
    dek: "Freddie Mac's 30-year average climbed to 6.71% the week of September 3, 2026, its highest print in over a year. Here's the real math on a Las Vegas payment, and why it's happening in a market with more room to negotiate than it's had in years.",
    byline: "Mikey Del Rosario",
    date: "September 2026",
    publishedAt: "2026-09-07",
    category: "Market Watch",
    // Built via the autonomous scheduled editorial-publishing routine, on
    // genuine fresh news independently re-verified this run: Freddie Mac's
    // own PMMS release (freddiemac.com/pmms, week of Sept 3, 2026) for the
    // 30-year (6.71%, up from 6.66%) and 15-year (6.04%, up from 5.98%)
    // rates, cross-checked against the official GlobeNewswire release; the
    // "13-month high" framing corroborated independently by AP wire coverage
    // carried on Yahoo Finance, WTOP, and KSAT. Local price/inventory context
    // reused from the already-sourced las-vegas-home-prices-july-2026 piece
    // (LVR, July 2026) — an LVR August 2026 report was checked for and
    // confirmed not yet published, so no August figure is used anywhere.
    // Financing-cost topic, not a place, and C:\LVINIT\Images wasn't
    // reachable from this cloud session — originally a generated cover
    // (script command above superseded). On 2026-09-10, Mikey supplied an
    // AI-generated hero graphic directly (a stylized home/skyline scene with
    // a "Mortgage Rates 6.71% · September 2026" data callout) and explicitly
    // approved bypassing CLAUDE.md's no-AI-imagery default for this one
    // piece. It is not real photography and carries no photo credit by his
    // request. `imageMode: "editorial-cover"` is kept (renders empty alt on
    // this card) because the honest framing is "graphic," not "photograph of
    // an actual place" — same reasoning as a script-generated cover, even
    // though this asset didn't come from the script. The full hero on the
    // story page itself carries its own honest, non-empty alt text.
    image: "/images/hero/las-vegas-mortgage-rates-september-2026-hero.webp",
    imageMode: "editorial-cover",
    href: "/guides/las-vegas-mortgage-rates-september-2026",
  },
  {
    slug: "one-civic-center-north-las-vegas-redevelopment",
    title:
      "One Civic Center: What's Actually Happening at North Las Vegas's Old City Hall Site",
    dek: "North Las Vegas sold its vacant old City Hall block for about $1,939, in exchange for a contractually required civic building, apartments, and commercial space. What's confirmed, and when any of it might exist.",
    byline: "LVINIT Editorial",
    date: "September 2026",
    publishedAt: "2026-09-05",
    category: "Local Feature",
    // Built via the autonomous scheduled editorial-publishing routine, on a
    // genuine story: Las Vegas Review-Journal, Sept 3, 2026, independently
    // re-verified this run via WebFetch/WebSearch and corroborated by Fox5
    // Vegas, News3LV, and KTNV (Jan 2026 demolition kickoff) plus Hoodline
    // and NVBEX (Sept 2026 land-sale story). No repo photography depicts
    // this specific downtown government block, and C:\LVINIT\Images wasn't
    // reachable from this cloud session — carries a generated LVINIT
    // editorial cover.
    //   node scripts/generate-guide-cover.mjs --slug one-civic-center-north-las-vegas-redevelopment \
    //     --category "Local Feature" --subject "One Civic Center" \
    //     --out one-civic-center-editorial-cover.webp
    image: "/images/covers/one-civic-center-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/one-civic-center-north-las-vegas-redevelopment",
  },
  {
    slug: "monument-hills-northwest-las-vegas",
    title:
      "Monument Hills: What a New 6,000-Home Community Means for Northwest Las Vegas",
    dek: "Developers just closed on 940 acres for $94 million in the far northwest valley. It's City of Las Vegas land, not North Las Vegas, and nothing is buyable until spring 2028 at the earliest.",
    byline: "LVINIT Editorial",
    date: "September 2026",
    publishedAt: "2026-09-03",
    category: "Local Feature",
    // Built via the autonomous scheduled editorial-publishing routine, on a
    // genuine breaking story: Las Vegas Review-Journal, Eli Segall, Sept 2,
    // 2026, corroborated same-week by 8 News Now, News 3 LV, and KTNV.
    //
    // IMAGERY — originally carried a generated LVINIT editorial cover because
    // C:\LVINIT\Images wasn't reachable from that cloud session and no repo
    // photography depicted this specific, still-vacant site. On 2026-09-17,
    // Mikey uploaded his own drone/ground photography of the actual site
    // (via GitHub web upload) and asked that it be used as hero and card.
    // Genuine Mikey-owned photography, so `imageMode` is left unset
    // ("photo"). The superseded generated cover
    // (public/images/covers/monument-hills-editorial-cover.webp) is deleted
    // since nothing references it anymore.
    image: "/images/hero/monument-hills-sunstone-site-aerial-drone.webp",
    imageAlt:
      "Aerial drone photo of the existing Sunstone neighborhood's rooftops in the foreground, with the vacant Monument Hills parcel stretching toward the Spring Mountains in the distance",
    href: "/guides/monument-hills-northwest-las-vegas",
  },
  {
    slug: "henderson-vs-southwest-las-vegas",
    title: "Henderson vs. Southwest Las Vegas: Where Should You Actually Move?",
    dek: "An incorporated city with a huge range of communities against an informal, still-forming growth corridor with no legal boundary. The honest side-by-side, without a brochure in sight.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-31",
    category: "Comparisons",
    // Built via the autonomous scheduled editorial-publishing routine: no
    // fresh, corroborated breaking story cleared the sourcing bar this run,
    // so the routine filled a genuine content-cluster gap instead (the other
    // two live pillar guides, Henderson and Southwest Las Vegas, had never
    // been compared against each other).
    //
    // Card image updated twice 2026-08-31 at Mikey's direction. The first
    // swap reused a drone still whose source filename suggested it was
    // actually The Lakes, not Henderson or Southwest — flagged, and Mikey
    // corrected it. This is the corrected photo: a park in Mountain's Edge, a
    // Southwest Las Vegas master-planned community the article's own
    // "Housing stock" section already names. Genuinely in scope, no caveat
    // needed. The original generated cover is still on disk if ever reverted:
    //   node scripts/generate-guide-cover.mjs --slug henderson-vs-southwest-las-vegas \
    //     --category "Comparisons" --subject "HENDERSON VS SOUTHWEST" \
    //     --out henderson-vs-southwest-las-vegas-editorial-cover.webp
    //   -> public/images/covers/henderson-vs-southwest-las-vegas-editorial-cover.webp
    image: "/images/hero/southwest-las-vegas-mountains-edge-park-aerial-drone.webp",
    imageAlt:
      "Aerial drone view of a park in Mountain's Edge, a master-planned Southwest Las Vegas community, with the valley and mountains beyond.",
    href: "/guides/henderson-vs-southwest-las-vegas",
  },
  {
    slug: "las-vegas-down-payment-assistance-programs-2026",
    title: "You Don't Need 20% Down To Buy a Home in Las Vegas",
    dek: "FHA starts at 3.5% down, VA loans can be 0%, and Nevada runs real down-payment-assistance programs, including one that launched in December 2025. Here's what the real minimums and programs actually look like.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-29",
    category: "Buyer Guide",
    // Real Mikey-owned drone photography: a Las Vegas residential
    // neighborhood aerial (tile-roofed tract homes, rooftop solar, desert
    // mountains). This piece is valley-wide, not tied to one community, so
    // the alt text makes no specific-neighborhood claim either. Same file is
    // wired as the page's hero in
    // app/guides/las-vegas-down-payment-assistance-programs-2026/page.tsx.
    image: "/images/hero/las-vegas-residential-neighborhood-aerial-drone.webp",
    imageAlt:
      "Aerial drone view of a Las Vegas residential neighborhood, with rows of tile-roofed tract homes, rooftop solar panels, and desert mountains under a blue sky in the background.",
    href: "/guides/las-vegas-down-payment-assistance-programs-2026",
  },
  {
    slug: "las-vegas-starter-home-prices-2026",
    title:
      "Las Vegas Starter Homes Have More Than Doubled Since 2016 — And They Just Got a Little Cheaper",
    dek: "Zillow research reported by the Las Vegas Review-Journal puts the typical Las Vegas starter home at $312,141 in July 2026, more than double its 2016 value, but down 3.2% from a year earlier.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-27",
    category: "Market Watch",
    // Real Mikey-owned photography: two adjacent new-construction homes in a
    // Las Vegas subdivision (desert xeriscape, tile roofs, rooftop solar on
    // one home). Valley-wide new-construction imagery, not a photo of any
    // specific neighborhood named in this piece — the article's data is
    // valley-wide, not submarket-specific, so the alt text makes no such
    // claim either. Same file is wired as the page's hero in
    // app/guides/las-vegas-starter-home-prices-2026/page.tsx.
    image: "/images/hero/las-vegas-starter-home-new-construction.webp",
    imageAlt:
      "Two adjacent two-story stucco homes in a new Las Vegas subdivision, with tile roofs, rooftop solar on one home, desert rock landscaping, and small builder yard signs, under a clear blue sky.",
    href: "/guides/las-vegas-starter-home-prices-2026",
  },
  {
    slug: "first-summer-in-vegas",
    title: "Surviving Your First Las Vegas Summer",
    dek: "The practical version, not the panicked version.",
    byline: "LVINIT Editorial",
    date: "August 2026",
    publishedAt: "2026-08-23",
    category: "Moving Here",
    // No authentic photography for this one yet, so it carries a generated
    // LVINIT editorial cover — a high desert sun breaking into heat bands over
    // a horizon rule. Drawn artwork, not a photograph of anywhere. Replace with
    // `imageMode: "photo"` + a real `image`/`imageAlt` when a photo lands.
    //   node scripts/generate-guide-cover.mjs --slug first-summer-in-vegas \
    //     --category "Moving Here" --subject "Las Vegas Summer" \
    //     --out las-vegas-summer-editorial-cover.webp
    image: "/images/covers/las-vegas-summer-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/first-summer-in-vegas",
  },
  {
    slug: "cost-of-living-2026",
    title: "Why the Seller's Nevada Property Tax Bill May Not Be Yours",
    // Card copy must track the article after its legal review — the earlier
    // "the cap is tied to the owner, not the house" framing was removed there
    // and must not survive here. Do not reintroduce it, or any claim that the
    // tax history resets, that taxable value resets to the purchase price, or
    // that a new buyer necessarily pays more than the seller.
    dek: "Nevada's 3% owner-occupied property-tax abatement depends on the current owner establishing the home as their primary residence. Here's what changes at a sale, what doesn't, and what buyers should verify before closing.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-21",
    category: "Cost of Living",
    // Carries a generated LVINIT editorial cover: an abstract parcel/plat
    // subdivision with one parcel picked out and a dashed line of transfer
    // through it. No real plat, no assessor record, no figures of any kind.
    // (`/images/guide-cost-of-living-2026.jpg` is a generic stand-in left over
    // from the old cost-of-living placeholder — it does not depict this story
    // and must not be shown as LVINIT photography.)
    //   node scripts/generate-guide-cover.mjs --slug cost-of-living-2026 \
    //     --category "Cost of Living" --subject "Property Tax" \
    //     --out nevada-property-tax-editorial-cover.webp
    image: "/images/covers/nevada-property-tax-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/nevada-property-tax-abatement-resale-buyers",
  },
  {
    slug: "summerlin-vs-henderson",
    title: "Summerlin vs. Henderson: Where Should You Actually Move?",
    dek: "Two of the city's most-recommended suburbs, compared honestly on schools, commute, and the tradeoffs nobody puts in a brochure.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-19",
    category: "Comparisons",
    pullQuote:
      "Both are good answers. They're just good answers to different questions.",
    // Real, already-live Mikey photography (Fox Hill Park / Red Rock drone
    // shot) — same asset used on the article hero and the Summerlin guide.
    image: "/images/hero/summerlin-fox-hill-park-red-rock-aerial-drone.webp",
    imageAlt:
      "Aerial drone view over Fox Hill Park in Summerlin, the Red Rock escarpment rising beyond the rooftops.",
    href: "/guides/summerlin-vs-henderson",
  },
  {
    slug: "las-vegas-new-home-sales-july-2026",
    title:
      "Las Vegas New-Home Sales Jumped in July 2026 — But Builders Are Still Pulling Back",
    dek: "Home Builders Research data shows builder sales up 28% month over month in July, still down 7% year over year, with permits down 23% and new-construction pricing running well above the resale median.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-25",
    category: "Market Watch",
    // Real Mikey-owned photography: a Lennar new-construction street at
    // Mockingbird in Summerlin (framing mid-build, finished homes under
    // scaffolding, work trucks at the curb). Same file is wired as the
    // page's hero in app/guides/las-vegas-new-home-sales-july-2026/page.tsx.
    image: "/images/hero/lennar-mockingbird-summerlin-new-construction-drone.webp",
    imageAlt:
      "Elevated view of a Lennar new-construction street at Mockingbird in Summerlin, Las Vegas: finished stucco homes under scaffolding on the left, open timber framing mid-build on the right, work trucks and dumpsters along the curb, and the valley and mountains visible in the haze behind.",
    href: "/guides/las-vegas-new-home-sales-july-2026",
  },
  {
    slug: "las-vegas-home-prices-july-2026",
    title:
      "Las Vegas Home Prices Pulled Back From Their Record High in July 2026",
    dek: "LVR's July 2026 report shows the median single-family price slipped to $480,000, down 2% from the record set in May and June. Here's the honest read on what changed and what didn't.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-17",
    category: "Market Watch",
    image: "/images/guide-las-vegas-home-prices-july-2026.webp",
    imageAlt:
      "Single-family homes across a Las Vegas valley neighborhood, mountains behind them.",
    href: "/guides/las-vegas-home-prices-july-2026",
  },
  {
    slug: "what-500k-buys-in-las-vegas",
    title: "What $500K Buys in Las Vegas",
    dek: "Three real home tours showing how different the options can be at roughly the same budget.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-04",
    category: "Buyer Guide",
    // The article's own poster art (also its StoryMeta image) — the video this
    // companion piece is built around.
    image: "/images/video-what-500k-gets-you-in-las-vegas.jpg",
    imageAlt:
      "Title card for the LVINIT video “What $500K Actually Gets You in Las Vegas.”",
    href: "/guides/what-500k-buys-in-las-vegas",
  },
  {
    slug: "will-las-vegas-home-prices-drop",
    title:
      "Inventory Is Rising in Las Vegas. So Why Aren't Home Prices Falling?",
    dek: "Inventory and days on market climbed through mid-2026, yet prices held at a record. Here's what's actually holding them up, and what would have to change.",
    byline: "Mikey Del Rosario",
    date: "August 2026",
    publishedAt: "2026-08-04",
    category: "Market Watch",
    // No authentic photograph for this explainer, so it carries a generated
    // LVINIT editorial cover: floating strata, no axis and no baseline, because
    // anything anchored would read as a chart of real inventory. It plots
    // nothing — the line lengths are seeded noise, not market data.
    //   node scripts/generate-guide-cover.mjs --slug will-las-vegas-home-prices-drop \
    //     --category "Market Watch" --subject "Inventory" \
    //     --out las-vegas-inventory-editorial-cover.webp
    image: "/images/covers/las-vegas-inventory-editorial-cover.webp",
    imageMode: "editorial-cover",
    href: "/guides/will-las-vegas-home-prices-drop",
  },
  {
    slug: "downtown-arts-district-guide",
    title: "A Local's Guide to the Downtown Arts District",
    dek: "Where to get coffee, who's actually your neighbor, and what changes after 6pm.",
    byline: "Mikey Del Rosario",
    date: "July 2026",
    publishedAt: "2026-07-15",
    category: "Neighborhoods",
    image: "/images/guide-arts-district-walkable-sidewalk.webp",
    imageAlt:
      "A walkable sidewalk in the Downtown Arts District, storefronts and murals along the street.",
    href: "/neighborhoods/downtown-arts-district",
  },
  {
    slug: "four-seasons-private-residences",
    title: "Four Seasons Private Residences",
    dek: "Henderson's MacDonald Highlands is getting a Four Seasons address. Here's what's actually being built, and what's still unconfirmed.",
    byline: "Mikey Del Rosario",
    date: "July 2026",
    publishedAt: "2026-07-08",
    category: "Local Feature",
    // TEMPORARY card image: the video-thumbnail art (has baked-in title text);
    // approved by Mikey as a stand-in. Swap for a clean drone still when one
    // lands.
    image: "/images/features/four-seasons-private-residences.webp",
    imageAlt:
      "The Four Seasons Private Residences construction site in MacDonald Highlands, Henderson.",
    href: "/neighborhoods/henderson/four-seasons-private-residences",
  },
  {
    slug: "summerlin-fourth-of-july-parade",
    title: "Summerlin Fourth of July Parade",
    dek: "A local look at one of Summerlin's favorite traditions, and what it says about living here.",
    byline: "Mikey Del Rosario",
    date: "July 2026",
    publishedAt: "2026-07-06",
    category: "Local Feature",
    image: "/images/features/summerlin-fourth-of-july-parade-banner.webp",
    imageAlt:
      "Crowds lining a Summerlin street for the Fourth of July parade, flags and floats passing by.",
    href: "/neighborhoods/summerlin/fourth-of-july-parade",
  },
  {
    slug: "nevada-first-standalone-childrens-hospital-southwest-las-vegas",
    title: "Nevada's First Standalone Children's Hospital Just Broke Ground in Southwest Las Vegas",
    dek: "Intermountain Health broke ground Oct. 26 on a 33-acre campus at UNLV's Harry Reid Research & Technology Park. What's confirmed, what isn't, and what it means for families in the southwest valley.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-27",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-CHILDRENS-HOSPITAL-HARRY-REID. Primary source: Intermountain Health
    // release of 2026-10-26. Image is Mikey's own 2026-10-28 photo of the
    // construction fence banner at the hospital site (same as the article hero).
    image: "/images/intermountain-childrens-hospital-construction-fence-banner-opening-2030-southwest-las-vegas.webp",
    imageAlt:
      "Construction fence banner at the future Intermountain Health children's hospital site in Southwest Las Vegas, reading Felicia and Ben Horowitz Children's Hospital and Opening 2030, with bare gravel ground in front.",
    href: "/guides/nevada-first-standalone-childrens-hospital-southwest-las-vegas",
  },
  {
    slug: "i-215-northern-beltway-trail-north-las-vegas",
    title: "The I-215 Northern Beltway Trail: What North Las Vegas Is Building and When You Can Use It",
    dek: "North Las Vegas broke ground on a paved, lit trail along the 215. Phase 1 is expected in late 2027. What's confirmed and what isn't.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-04",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar LR-I215-NORTHERN-BELTWAY-TRAIL.
    // Card image is contextual North Las Vegas development, not the trail.
    image: "/images/editorial/north-las-vegas-new-development-road-mountains.jpg",
    imageAlt:
      "Divided road in North Las Vegas passing new homes and vacant desert lots toward rugged mountains under a cloudy sky.",
    href: "/guides/i-215-northern-beltway-trail-north-las-vegas",
  },
  {
    slug: "summerlin-parkway-trail-summerlin-las-vegas",
    title: "The Summerlin Parkway Trail: What the City Is Building From the 215 to Rampart",
    dek: "A $26 million, 3.5-mile trail along Summerlin Parkway, with a wash bridge and Crestdale tunnel. The City lists Spring 2027.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-07",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar LR-SUMMERLIN-PARKWAY-TRAIL.
    // Card image is a contextual Summerlin photo, not the trail.
    image: "/images/editorial/summerlin-community-road-flags-desert-cliffs.jpg",
    imageAlt:
      "Curving Summerlin road with blue banner flags and a neighborhood directional sign beneath tall desert cliffs.",
    href: "/guides/summerlin-parkway-trail-summerlin-las-vegas",
  },
  {
    slug: "pavilion-center-pool-olympic-size-aquatics-summerlin",
    title: "Pavilion Center Pool in Summerlin: The City's New Outdoor Olympic-Size Pool, Costs and What to Know",
    dek: "A $18.9 million outdoor Olympic-size pool opened June 29 in Summerlin. Daily swim is $2 to $3; the posted outdoor hours are lap swim.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-09",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar LR-PAVILION-CENTER-AQUATICS.
    // Card image is a contextual Summerlin West photo, not the pool.
    image: "/images/editorial/summerlin-west-grand-park-ballfields-playground-aerial.jpg",
    imageAlt:
      "Aerial view of Grand Park's shaded playground and ballfields with new homes and desert mountains behind in Summerlin West.",
    href: "/guides/pavilion-center-pool-olympic-size-aquatics-summerlin",
  },
  {
    slug: "hylo-park-north-las-vegas-sports-entertainment-district",
    title: "Hylo Park in North Las Vegas: What's Open, What's Being Built, and What Comes Next",
    dek: "A 73-acre youth sports and entertainment district on the old Fiesta Rancho site. Retail and the arena are in use; the field house is still coming.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-08",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar LR-HYLO-PARK-NLV.
    // No card image: no first-party Hylo Park photo exists yet.
    href: "/guides/hylo-park-north-las-vegas-sports-entertainment-district",
  },
  {
    slug: "hualapai-grand-teton-police-substation-park-northwest-las-vegas",
    title: "A New Police Substation and 2-Acre Park Are Going Up at Hualapai and Grand Teton",
    dek: "A $27.2 million city project in northwest Las Vegas: a 13,300 sq ft Metro substation and a park, targeting early 2027.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-06",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar WATCH item
    // LR-HUALAPAI-GRAND-TETON-SUBSTATION-PARK (city release read). Card image =
    // LVINIT drone still of Skye Canyon (area context, not the project site).
    image: "/images/editorial/skye-canyon-northwest-las-vegas-neighborhood-aerial-mountains.jpg",
    imageAlt:
      "Aerial view of Skye Canyon neighborhoods in northwest Las Vegas spreading toward open desert and the Spring Mountains.",
    href: "/guides/hualapai-grand-teton-police-substation-park-northwest-las-vegas",
  },
  {
    slug: "sloan-lane-bridge-las-vegas-wash-east-las-vegas",
    title: "The New Sloan Lane Bridge: What Clark County Just Opened Over the Las Vegas Wash",
    dek: "A $13.9 million extension linking Ruby Creek Drive and Vegas Valley Drive opened Oct. 23. Who it helps, who is wary, and what isn't confirmed.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-05",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher (no Local Radar READY assignment;
    // Development Watch signal). Card image = the article hero, supplied by
    // Mikey (original capture source not documented).
    image: "/images/hero/sloan-lane-bridge.png",
    imageAlt:
      "Newly paved road with marked crosswalks, yellow pedestrian-crossing signs on an overhead arm and posts, and a fenced concrete bridge wall alongside, with open desert and mountains in the distance under a clear blue sky.",
    href: "/guides/sloan-lane-bridge-las-vegas-wash-east-las-vegas",
  },
  {
    slug: "new-windsor-park-north-las-vegas-93-homes",
    title: "New Windsor Park: The 93 Homes North Las Vegas Is Building for a Sinking Neighborhood",
    dek: "93 single-story homes at Carey Ave and West St for families from the sinking Windsor Park. Funding, timeline and the December 2026 target.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-03",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-NEW-WINDSOR-PARK-NLV. Card image = aerial of homes under construction
    // supplied by Mikey (capture date not documented).
    image: "/images/new-windsor-park-north-las-vegas-homes-under-construction-aerial.webp",
    imageAlt:
      "Aerial view of rows of single-story homes under construction in North Las Vegas, with tan sheathing, green weather barrier and white roofs, bulldozers on bare dirt, existing neighborhoods behind and mountains in the distance.",
    href: "/guides/new-windsor-park-north-las-vegas-93-homes",
  },
  {
    slug: "echo-trail-park-community-center-southwest-las-vegas",
    title: "Echo Trail Park: Clark County Approves a 58,000 Sq Ft Community Center for Southwest Las Vegas",
    dek: "Clark County approved a two-story community center at Echo Trail Park. What's inside, the parking changes, and what's expected by 2028.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-02",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-ECHO-TRAIL-COMMUNITY-CENTER. Card image = LVINIT photo of the county's
    // site sign at the park (not a rendering, not a finished building).
    image: "/images/echo-trail-park-future-community-center-sign-southwest-las-vegas.webp",
    imageAlt:
      "Green Clark County sign on the lawn at Echo Trail Park in southwest Las Vegas reading Future Site of Your Community Center, with Commissioner Michael Naft's name and a drawing of the planned building, and homes and mountains in the distance.",
    href: "/guides/echo-trail-park-community-center-southwest-las-vegas",
  },
  {
    slug: "casara-west-henderson-affordable-apartments",
    title: "Casara at West Henderson: 390 Affordable Apartments Approved Near Las Vegas Blvd and Larson Lane",
    dek: "Henderson's council approved 390 income-restricted apartments near Inspirada. Who qualifies, what's reported on timing, and what isn't confirmed.",
    byline: "LVINIT Editorial",
    date: "November 2026",
    publishedAt: "2026-11-01",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-CASARA-WEST-HENDERSON. Card image is the hero: Ovation developer
    // rendering (concept art, not a photo of the site).
    image: "/images/casara-west-henderson-affordable-apartments-rendering-hero.webp",
    imageAlt:
      "Developer rendering of the planned Casara at West Henderson apartment community: three-story stucco buildings with balconies, palm trees and desert landscaping along a street, with red rock hills behind. An artist's concept, not a photo of the site.",
    href: "/guides/casara-west-henderson-affordable-apartments",
  },
  {
    slug: "patriot-housing-lv-sunrise-manor-veteran-housing",
    title: "Patriot Housing LV: What Clark County Approved for 348 Veteran-Focused Apartments in Sunrise Manor",
    dek: "Staff recommended denial; commissioners approved it 7-0 on Oct. 7 with conditions. What's approved, what's not known yet.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-31",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-PATRIOT-HOUSING-LV. Card image is the hero: project rendering
    // supplied by Mikey (concept art, not a photo of the site).
    image: "/images/patriot-housing-lv-sunrise-manor-veteran-housing-rendering.webp",
    imageAlt:
      "Rendering of the planned Patriot Housing LV apartment community: three-story stucco buildings with balconies, young trees and desert landscaping around a parking area under a blue sky. An artist's concept, not a photo of the site.",
    href: "/guides/patriot-housing-lv-sunrise-manor-veteran-housing",
  },
  {
    slug: "maryland-parkway-red-line-rtc-las-vegas",
    title: "The Maryland Parkway RED LINE: What's Running, and What's Still Torn Up",
    dek: "RTC's RED LINE replaced Route 109 on Aug. 23 with a bus every 12 minutes. What's confirmed, what's still under construction south of Sahara, and what hasn't been published.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-30",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-RTC-RED-LINE-MARYLAND-PKWY. No LVINIT photography of the line yet,
    // so the card renders its designed non-photographic fallback.
    href: "/guides/maryland-parkway-red-line-rtc-las-vegas",
  },
  {
    slug: "municipal-gym-downtown-summerlin",
    title: "Municipal Gym Is Coming to Downtown Summerlin: What We Know Before the Nov. 2 Founding Sale",
    dek: "The Mark Wahlberg-backed gym at 2315 Summa Drive now opens Dec. 29, 2026, per Wahlberg's announcement. Posted rates, terms and what's unconfirmed.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-29",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-MUNICIPAL-GYM-DOWNTOWN-SUMMERLIN. Card image is the hero (storefront photo).
    image: "/images/municipal-gym-storefront-downtown-summerlin-coming-soon.webp",
    imageAlt:
      "Storefront at 2315 Summa Drive in Downtown Summerlin with Municipal Gym signage over the doors, Future Home window graphics reading late winter 2026, a blue panel above the entrance and two palm trees.",
    href: "/guides/municipal-gym-downtown-summerlin",
  },
  {
    slug: "the-foundry-lennar-cashman-downtown-las-vegas",
    title: "The Foundry: What Lennar's 1,000-Home Neighborhood at Cashman Means for Downtown Las Vegas",
    dek: "Lennar broke ground Oct. 15 on 1,000+ homes starting in the $300,000s at the former Cashman Center and Grant Sawyer sites. What's confirmed, what isn't, and what it means for downtown.",
    byline: "LVINIT Editorial",
    date: "October 2026",
    publishedAt: "2026-10-28",
    category: "Local Feature",
    // Built by the LVINIT Daily Publisher from Local Radar assignment
    // LR-THE-FOUNDRY-CASHMAN. Card image is the groundbreaking photo (same as hero).
    image: "/images/the-foundry-lennar-homes-downtown-las-vegas-groundbreaking.webp",
    imageAlt:
      "Officials and Lennar representatives in hard hats turn gold shovels of gravel at the ceremonial groundbreaking for The Foundry, with a Deere loader, a stage and an American flag behind them.",
    href: "/guides/the-foundry-lennar-cashman-downtown-las-vegas",
  },
];

/**
 * Every guide eligible to appear in a public feed, newest first.
 *
 * Eligibility is driven entirely by metadata — there is no slug allow/deny
 * list, so a new entry in `guides` surfaces automatically:
 *   1. not a draft,
 *   2. has a real `href` (LVINIT never ships a card that goes nowhere),
 *   3. has a verified `publishedAt` to sort on.
 *
 * Ties on `publishedAt` fall back to registry order — deterministic, and it
 * invents no editorial chronology the dates don't actually support.
 */
export const publishedGuides: Guide[] = guides
  .map((guide, index) => ({ guide, index }))
  .filter(
    ({ guide }) =>
      guide.status !== "draft" &&
      Boolean(guide.href) &&
      Boolean(guide.publishedAt)
  )
  .sort((a, b) => {
    const byDate = b.guide.publishedAt!.localeCompare(a.guide.publishedAt!);
    return byDate !== 0 ? byDate : a.index - b.index;
  })
  .map(({ guide }) => guide);

/**
 * The `/guides` index order: pinned guides first (in `publishedGuides`
 * order), then everything else newest first.
 */
export const guidesIndex: Guide[] = [
  ...publishedGuides.filter((guide) => guide.pinned),
  ...publishedGuides.filter((guide) => !guide.pinned),
];

/** The newest `count` published guides — what "Latest from LVINIT" renders. */
export function latestGuides(count = 3): Guide[] {
  return publishedGuides.slice(0, count);
}
