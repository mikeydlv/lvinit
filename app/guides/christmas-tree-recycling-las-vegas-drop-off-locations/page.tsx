import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEIGHBORHOODS & LIVING: where to recycle a Christmas tree in the Las Vegas
// Valley, 2026-27 season, sorted by part of town. Built by the LVINIT Daily
// Publisher (2026-12-24) from Local Radar primary assignment
// LR-CHRISTMAS-TREE-RECYCLING-2026-27.
//
// FACT DISCIPLINE (all read 2026-12-24):
// - PRIMARY: UNLV release, Dec 21, 2026 (Dec 26-Jan 15; two relocated sites;
//   prep rules incl. stands; Move It $25; Henderson mulch parks, dates, 7-3;
//   8,000+ trees / ~71 tons last year; nearly 315,000 since 2001).
// - PRIMARY: Springs Preserve program page and 32-site list (addresses, access
//   notes, closed Tue/Wed).
// - News 3 (Dec 21, updated Dec 23): Henderson Dec 23-Jan 18; North Las Vegas
//   Dec 23-Jan 20, 6 a.m.-11 p.m. Fox5 (Dec 21): Capriola woodchipper demo;
//   gives Jan 20 for Henderson, so the earlier Jan 18 is used and explained.
// - City of Henderson and North Las Vegas sites returned 403 to this run.
// - The official list lumps Las Vegas and county sites together. Grouping them
//   by part of town is LVINIT's, from the street addresses.
// OMITTED / NOT CLAIMED: hours outside North Las Vegas; whether Republic
//   Services takes trees at the curb (no current notice found); Boulder City
//   dates as a separate window; Madeira Canyon Park (Review-Journal list only,
//   unread); the Springs Preserve's higher running total (conflicts with UNLV).
// IMAGERY: no first-party photo of a drop site exists and none was added the
//   morning of publication, so the hero is photoless with an editorial cover.
//   node scripts/generate-guide-cover.mjs \
//     --slug christmas-tree-recycling-las-vegas-drop-off-locations \
//     --category "Local Feature" --subject "Tree Recycling" \
//     --out christmas-tree-recycling-las-vegas-editorial-cover.webp
// REFRESH each December: dates, sites and the Move It price.
// ---------------------------------------------------------------------------

const PATH = "/guides/christmas-tree-recycling-las-vegas-drop-off-locations";
const TITLE =
  "Where to Recycle Your Christmas Tree in Las Vegas, by Part of Town";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  unlv: "https://www.unlv.edu/news/release/holiday-tradition-christmas-tree-recycling-program-returns-southern-nevada-dec-26",
  program:
    "https://www.springspreserve.org/education-conservation/christmas-tree-recycling.html",
  sites:
    "https://www.springspreserve.org/education-conservation/christmas-tree-recycling-sites.html",
  news3:
    "https://news3lv.com/news/local/where-to-recycle-christmas-tree-las-vegas-henderson-nlv-southern-nevada-mulch-conservation-holidays",
  fox5: "https://www.fox5vegas.com/2026/12/21/where-recycle-christmas-trees-henderson-north-las-vegas/",
  moveIt: "https://www.gomoveit.com/",
};

const meta: StoryMeta = {
  title: "Christmas Tree Recycling Las Vegas: Drop-Off Sites | LVINIT",
  headline: TITLE,
  description:
    "Free Christmas tree drop-off sites across Las Vegas, Henderson, North Las Vegas and Summerlin for 2026-27, sorted by part of town, with dates, rules and where to get free mulch.",
  path: PATH,
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Christmas tree recycling", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

type Site = { name: string; where: string };

function SiteList({ sites }: { sites: Site[] }) {
  return (
    <ul className={listCls}>
      {sites.map((s) => (
        <li key={s.where}>
          <span className="text-lvinit-black">{s.name}</span>, {s.where}
        </li>
      ))}
    </ul>
  );
}

function Area({ name, sites }: { name: string; sites: Site[] }) {
  return (
    <div className="mt-10 first:mt-0">
      <h3 className="mb-4 font-display text-heading-sm font-bold text-lvinit-black">
        {name}
      </h3>
      <SiteList sites={sites} />
    </div>
  );
}

const northLasVegas: Site[] = [
  { name: "Aviary Park", where: "6750 Aviary Way" },
  { name: "Cheyenne Sports Complex", where: "3500 E. Cheyenne Ave." },
  { name: "Seastrand Park", where: "6330 Camino Eldorado Pkwy." },
];

const henderson: Site[] = [
  { name: "Acacia Park", where: "50 Casa Del Fuego St." },
  { name: "Anthem Hills Park", where: "2256 N. Reunion Dr." },
  { name: "Arroyo Grande Sports Complex", where: "298 Arroyo Grande Blvd." },
  { name: "Capriola Park", where: "2155 Via Firenze" },
  { name: "Discovery Park", where: "2011 Paseo Verde Pkwy." },
  { name: "Mission Hills Park", where: "551 E. Mission Dr." },
  { name: "Pecos Legacy Park", where: "150 N. Pecos Rd." },
];

const areas: Array<{ name: string; sites: Site[] }> = [
  {
    name: "Summerlin and the west side",
    sites: [
      {
        name: "Las Vegas Ballpark, south parking lot",
        where: "1650 S. Pavilion Center Dr.",
      },
      {
        name: "Lot next to RC Willey",
        where:
          "northeast corner of Town Center Drive and Flamingo Road. Enter from Flamingo.",
      },
      { name: "Bruce Trent Park", where: "8851 Vegas Dr." },
      { name: "Lowe’s", where: "7550 W. Washington Ave." },
    ],
  },
  {
    name: "Northwest",
    sites: [
      { name: "Mountain Crest Park", where: "4701 N. Durango Dr." },
      { name: "Sunny Springs Park", where: "7620 Golden Talon Ave." },
      { name: "Lowe’s", where: "7751 N. El Capitan Way" },
      { name: "Lowe’s", where: "6050 W. Craig Rd." },
      {
        name: "Nevada Division of Forestry nursery",
        where: "inside Floyd Lamb Park at Tule Springs, 9600 Tule Springs Rd.",
      },
    ],
  },
  {
    name: "Southwest and Southern Highlands",
    sites: [
      { name: "Desert Breeze Park", where: "8275 Spring Mountain Rd." },
      { name: "Lowe’s", where: "5050 S. Fort Apache Rd." },
      {
        name: "Southern Highlands vacant lot",
        where:
          "northeast corner of Southern Highlands Parkway and Robert Trent Jones Lane. Enter from Robert Trent Jones.",
      },
    ],
  },
  {
    name: "Central Las Vegas and UNLV",
    sites: [
      {
        name: "Springs Preserve",
        where: "333 S. Valley View Blvd. No trees on Tuesdays or Wednesdays.",
      },
      { name: "Lowe’s", where: "4625 W. Charleston Blvd." },
      {
        name: "UNLV Rebel Recycling",
        where: "southeast corner of Flamingo Road and University Center Drive",
      },
    ],
  },
  {
    name: "East side and near the airport",
    sites: [
      { name: "Sunset Park", where: "2601 E. Sunset Rd." },
      { name: "Lowe’s", where: "5825 S. Eastern Ave." },
      { name: "Lowe’s", where: "2875 E. Charleston Blvd." },
      { name: "Lowe’s", where: "2465 N. Nellis Blvd." },
    ],
  },
  {
    name: "Craig Road, North Las Vegas",
    sites: [
      {
        name: "Lowe’s",
        where:
          "2570 E. Craig Rd. It’s on the regional list, so it starts Dec. 26, not with the city parks.",
      },
    ],
  },
];

export default function ChristmasTreeRecyclingPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Neighborhoods & Living",
        headline: TITLE,
        subheadline:
          "It's free, and there are more than 30 drop-off spots across the valley. Henderson and North Las Vegas parks are already taking trees. Most everywhere else starts Saturday, Dec. 26.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More useful things to know around the valley this time of year.",
        stories: [
          {
            name: "Holiday lights in Las Vegas",
            href: "/guides/holiday-lights-las-vegas-2026",
            category: "Local Feature",
            dek: "Several of the big displays keep running after Christmas.",
          },
          {
            name: "First Day Hikes near Las Vegas",
            href: "/guides/first-day-hikes-2027-las-vegas-valley-of-fire-ice-age-fossils",
            category: "Local Feature",
            dek: "A few good ways to start New Year's Day outside.",
          },
          {
            name: "Moving to Las Vegas",
            href: "/guides/moving-to-las-vegas",
            category: "Moving Here",
            dek: "The practical starting point if you're new here.",
          },
        ],
      }}
      ctas={{
        heading: "First Christmas in the valley?",
        body: "If you're still figuring out how things work here, or which part of town fits you, ask me.",
      }}
    >
      <StoryLede
        kicker="Neighborhoods & Living"
        lead="If you bought a real tree this year, don't put it in the trash. You can drop it off for free at more than 30 spots around the valley, and it gets chipped into mulch for local parks and school gardens. Two things to know first: the start and end dates depend on which city you're in, and flocked trees aren't accepted."
      />

      <StorySection heading="When you can drop it off">
        <ul className={listCls}>
          <li>
            <span className="text-lvinit-black">Las Vegas and Clark County:</span>{" "}
            Saturday, Dec. 26 through Friday, Jan. 15. That includes Summerlin,
            Southern Highlands and the Lowe&rsquo;s stores.
          </li>
          <li>
            <span className="text-lvinit-black">Henderson city parks:</span> Open
            since Dec. 23. Plan on Monday, Jan. 18 as the last day. News 3 lists
            Jan. 18 and Fox5 lists Jan. 20, so go with the earlier one.
          </li>
          <li>
            <span className="text-lvinit-black">North Las Vegas city parks:</span>{" "}
            Open since Dec. 23, through Wednesday, Jan. 20, from 6 a.m. to 11
            p.m., according to News 3.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          We only found posted drop-off hours for North Las Vegas. Anywhere
          else, go during the day while the park or store is open.
        </p>
      </StorySection>

      <StorySection muted heading="Get the tree ready first">
        <ul className={listCls}>
          <li>
            Take off the lights, wire, tinsel, ornaments, nails and the stand.
            Anything that isn&rsquo;t tree can contaminate the mulch and wreck
            the chipper.
          </li>
          <li>
            Flocked trees, the ones sprayed with fake snow, can&rsquo;t be
            recycled.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Las Vegas and Clark County sites">
        <p className={`mb-10 ${pCls}`}>
          These run Dec. 26 through Jan. 15. The official list puts them all in
          one long group, so we sorted them by part of town.
        </p>
        {areas.map((a) => (
          <Area key={a.name} name={a.name} sites={a.sites} />
        ))}
      </StorySection>

      <StorySection muted heading="Two sites moved">
        <p className={pCls}>
          If you usually take your tree to the RC Willey in{" "}
          <Link href="/neighborhoods/summerlin" className={linkCls}>
            Summerlin
          </Link>
          , UNLV says that drop-off is now a block south, near Town Center and
          Flamingo, and you get in from Flamingo.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Southern Highlands also has an updated spot: the lot at Southern
          Highlands Parkway and Robert Trent Jones Lane. Use the Robert Trent
          Jones side.
        </p>
      </StorySection>

      <StorySection heading="Henderson sites">
        <p className={`mb-5 ${pCls}`}>
          These seven city parks are open now.
        </p>
        <SiteList sites={henderson} />
        <p className={`mt-5 ${pCls}`}>
          Morrell Park, 500 Harris St., is on the Springs Preserve&rsquo;s list
          too, but it&rsquo;s missing from the Henderson lists News 3 and Fox5
          published this week. Pick one of the seven above unless you&rsquo;ve
          confirmed it with the city. For more on that side of the valley,
          here&rsquo;s our{" "}
          <Link href="/neighborhoods/henderson" className={linkCls}>
            Henderson guide
          </Link>
          .
        </p>
      </StorySection>

      <StorySection muted heading="North Las Vegas and Boulder City sites">
        <p className={`mb-5 ${pCls}`}>
          These three{" "}
          <Link href="/neighborhoods/north-las-vegas" className={linkCls}>
            North Las Vegas
          </Link>{" "}
          parks are open now:
        </p>
        <SiteList sites={northLasVegas} />
        <p className={`mt-5 ${pCls}`}>
          Boulder City has one site, the Bravo Ball Field parking lot at 891
          Avenue B. We didn&rsquo;t find separate dates for it, so use the
          regional window of Dec. 26 through Jan. 15.
        </p>
      </StorySection>

      <StorySection heading="If you can’t haul it yourself">
        <p className={pCls}>
          A local company called{" "}
          <a href={SRC.moveIt} className={extCls} target="_blank" rel="noopener noreferrer">
            Move It
          </a>{" "}
          will pick up your tree and take it to be recycled for $25, according
          to UNLV. You book it on their site.
        </p>
        <p className={`mt-5 ${pCls}`}>
          What about leaving it at the curb? We couldn&rsquo;t find a current
          notice from Republic Services about Christmas trees, so check with
          them before you drag it out there.
        </p>
      </StorySection>

      <StorySection muted heading="Free mulch in Henderson">
        <p className={pCls}>
          Henderson gives some of the mulch back. Residents can pick it up free
          from Dec. 28 through Jan. 19, 7 a.m. to 3 p.m., at Pecos Legacy,
          Acacia, Capriola and Discovery parks. Bring your own shovel and
          something to carry it in.
        </p>
        <p className={`mt-5 ${pCls}`}>
          In a desert yard, mulch helps the soil hold on to water. If
          you&rsquo;re rethinking your landscaping anyway, read up on{" "}
          <Link
            href="/guides/las-vegas-nonfunctional-grass-ban-2027-fines-2028"
            className={linkCls}
          >
            the valley&rsquo;s nonfunctional grass rules
          </Link>
          .
        </p>
        <p className={`mt-5 ${pCls}`}>
          Got kids who&rsquo;d like to see a tree go through a chipper?
          Henderson is running a live demonstration on Monday, Jan. 4, from 9 to
          11 a.m. at Capriola Park, with a planting activity and art projects
          while supplies last, Fox5 reports.
        </p>
      </StorySection>

      <StorySection heading="Where the trees go">
        <p className={pCls}>
          The program is run by the Southern Nevada Christmas Tree Recycling
          Committee, a group of more than 30 local businesses and agencies that
          includes UNLV and the Springs Preserve. UNLV says more than 8,000
          trees came in last year and turned into about 71 tons of mulch for
          parks, school gardens and landscape projects. Since the count began in
          2001, it&rsquo;s nearly 315,000 trees.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Dates and sites here are current as of Dec. 24. Before you load the
          car, it&rsquo;s worth a quick look at the{" "}
          <a href={SRC.sites} className={extCls} target="_blank" rel="noopener noreferrer">
            Springs Preserve&rsquo;s site list
          </a>{" "}
          in case something changes.
        </p>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">UNLV News Center</span>,
            Christmas tree recycling release, Dec. 21, 2026.{" "}
            <a href={SRC.unlv} className={extCls} target="_blank" rel="noopener noreferrer">
              unlv.edu
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Springs Preserve</span>,{" "}
            <a href={SRC.program} className={extCls} target="_blank" rel="noopener noreferrer">
              program page
            </a>{" "}
            and{" "}
            <a href={SRC.sites} className={extCls} target="_blank" rel="noopener noreferrer">
              drop-site list
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 Las Vegas</span>, updated
            Dec. 23, 2026.{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              news3lv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 Las Vegas</span>, Dec. 21,
            2026.{" "}
            <a href={SRC.fox5} className={extCls} target="_blank" rel="noopener noreferrer">
              fox5vegas.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
