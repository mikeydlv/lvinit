import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import {
  StoryPage,
  StoryLede,
  StorySection,
  StoryGallery,
  type GalleryImage,
} from "@/components/story";
import { LocalsNote, AreaSources, type AreaSource } from "@/components/area";

// ---------------------------------------------------------------------------
// GREEN VALLEY, HENDERSON — community guide under the Henderson pillar.
//
// ROUTE: /neighborhoods/henderson/green-valley, per the IA's community pattern
// (/neighborhoods/{neighborhood}/{community}, docs/INFORMATION_ARCHITECTURE.md
// §4). Linked from the homepage "More of the valley" list, the Henderson
// pillar's communities roster (Green Valley + Green Valley Ranch), and the
// sitemap. Lake Las Vegas gets its own guide separately.
//
// THE READER: someone relocating to Henderson deciding which homes to tour.
// The page is built around five decisions, not around Henderson history.
//
// FACT-CHECK LOG (checked 3 December 2026)
//  · Two separate master-plan polygons, "GREEN VALLEY" and "GREEN VALLEY
//    RANCH", exist in the City of Henderson GIS Master Plans layer
//    (maps.cityofhenderson.com …/OpenDataDevelopment/MapServer/3). There is
//    NO "Green Valley North" or "Green Valley South" master-plan polygon.
//  · "Green Valley South" IS a real name on the city's HOA layer: the master
//    association "Green Valley South Owners Association No. 1", with sub-
//    associations (Copper Ridge, Oak Forest Villas, Mountainside at Green
//    Valley, Tapatio, Stone Canyon). Its mapped area sits roughly around Pecos
//    Rd / Wigwam Pkwy / Pebble Rd. That road reading is OUR derivation from the
//    polygon, which is why the copy says "roughly" and sends readers to the map.
//  · "Green Valley North" appears only as a listing-site/data-vendor label
//    (Redfin, Trulia, Walk Score). The city uses no such name.
//  · Original Green Valley shows no single master association on the city HOA
//    layer — only stand-alone HOAs. Green Valley Ranch Community Association is
//    a master with 17 sub-associations on the layer, nearly all flagged gated.
//  · Road edges for the two city polygons (GV from about the Sunset Rd area
//    south toward Pebble/Wigwam; GVR's east side largely on Valle Verde Dr) are
//    derived by reverse-geocoding the polygons. No source states boundaries in
//    words, so every boundary line on this page is labeled approximate.
//  · Developer American Nevada Corp.; planning by 1973; opened 1978 (Wikipedia,
//    citing 1973 and 26 Oct 1978 Henderson Home News issues). The 8,400-acre
//    figure is DISPUTED (sources give 7,100 / 8,000 / 8,400 / 8,600) and is
//    deliberately not used here.
//  · Green Valley Ranch Resort opened 18 Dec 2001 (KTNV), 2300 Paseo Verde Pkwy.
//  · The District at Green Valley Ranch: 2240 Village Walk Dr (official site,
//    which also confirms the splash pad). Residences above shops is Wikipedia-
//    only, so the copy doesn't assert it.
//  · Green Valley Pkwy = I-215 Exit 5; Stephanie Exit 3, Valle Verde 3B,
//    Pecos/St Rose Exit 6 (AARoads). Henderson 215 Project: Q2 2025–Q2 2028;
//    pedestrian bridge at Village Walk Q2 2026–Q2 2027; diverging diamond at
//    Green Valley Pkwy Q1 2027–Q2 2028 (henderson215.com/schedule). I-215 Trail
//    closed Valle Verde–St Rose for the bridge work as of early Dec 2026.
//  · Facilities and addresses: City of Henderson facility pages, Henderson
//    Libraries, Galleria at Sunset, RTC Route 111 timetable (1 Aug 2026).
//  · NRS 116.4109: resale package + five-day cancellation window after receipt.
//
// PRICES: deliberately none. The two city polygons cross ZIP lines (the GVR
// polygon touches 89052, 89012 and 89074 on Census ZCTA boundaries), so no
// ZIP-level median describes "Green Valley", and there is no published,
// defensible submarket figure for these polygons.
//
// FAIR HOUSING: no school ratings, no crime or safety claims, no
// characterization of residents. Fit is housing, geography and logistics only.
//
// PHOTOGRAPHY: Mikey-owned stills only, from the approved first-party library
// (C:\LVINIT\Images). Every image slot below is OPTIONAL and renders only when
// a real asset is set. Hero chosen by Mikey (2026-12-03, uploaded to
// public/images/hero). Image-library `usage` is written only after this page
// is verified live.
// ---------------------------------------------------------------------------

const PATH = "/neighborhoods/henderson/green-valley";

/** Optional photography. Leave a slot null and its block doesn't render. */
const PHOTOS: {
  hero: { src: string; alt: string; width: number; height: number } | null;
  district: GalleryImage[];
  residential: GalleryImage[];
  forum: GalleryImage | null;
} = {
  hero: {
    src: "/images/hero/the-district-green-valley-ranch-henderson-sculpture-hero.webp",
    alt: "A brick-paved roundabout at The District at Green Valley Ranch in Henderson, with a tall bronze abstract sculpture on a planted island, a vine-covered pergola signed The Courtyard, palms, and a Williams-Sonoma storefront.",
    width: 1917,
    height: 1076,
  },
  district: [
    {
      src: "/images/the-district-green-valley-ranch-henderson-courtyard-fountain.webp",
      alt: "Wicker lounge sofas facing a shallow blue fountain at The District at Green Valley Ranch, with patio tables, striped umbrellas, shade trees, and a row of tall palms under string lights.",
      caption:
        "Lounge seating around the fountain at The District, off Village Walk Drive.",
    },
    {
      src: "/images/features/green-valley-ranch-the-district-palm-sidewalk-storefronts.webp",
      alt: "A sunny sidewalk at The District at Green Valley Ranch lined with tall palms in gravel planters, storefronts and a hanging sign for The Local on the right, and parked cars at the curb on the left.",
      caption:
        "The District is one of the few places in Green Valley you park once and walk.",
    },
  ],
  // Reserved for Mikey's residential-street stills (see handoff). Empty = hidden.
  residential: [],
  // Inline in #weekday, under the Multigen / library / arena paragraph.
  forum: {
    src: "/images/lees-family-forum.png",
    alt: "The front of Lee’s Family Forum in Henderson under a blue sky, with the arena name across the facade, The Saddlery and ticket office signs, glass entry doors, an American flag on a tall pole, and a palm on the left.",
    caption: "Lee’s Family Forum, at 200 S. Green Valley Pkwy.",
  },
};

const meta: StoryMeta = {
  title:
    "Living in Green Valley, Henderson: Areas, Homes & Daily Life | LVINIT",
  headline:
    "Living in Green Valley, Henderson: Neighborhoods, Homes, and Everyday Life",
  description:
    "Where Green Valley is, how Green Valley, Green Valley South and Green Valley Ranch differ, what a weekday looks like, and what to check on any Henderson address before you tour.",
  path: PATH,
  ...(PHOTOS.hero
    ? {
        image: PHOTOS.hero.src,
        imageWidth: PHOTOS.hero.width,
        imageHeight: PHOTOS.hero.height,
        imageAlt: PHOTOS.hero.alt,
      }
    : {}),
  datePublished: "2026-12-03",
  author: "Mikey Del Rosario",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Henderson", path: "/neighborhoods/henderson" },
    { name: "Green Valley", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const linkClass =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

const CITY_FACILITY = (id: number) =>
  `https://www.cityofhenderson.com/Home/Components/FacilityDirectory/FacilityDirectory/${id}/752`;

const LINKS = {
  myNeighborhood:
    "https://maps.cityofhenderson.com/public/myneighborhood/myneighborhood.html",
  hoaMap:
    "https://experience.arcgis.com/experience/0bfa452dddd14d71900545f24df53aef/",
  zoningMap: "https://maps.cityofhenderson.com/public/zoning/zoning.html",
  parksMap: "http://maps.cityofhenderson.com/public/parks/parks.html",
  ccsdZoning: "https://www.ccsd.net/zoning",
  azac: "https://sites.google.com/nv.ccsd.net/new-azacdzg-website/azac",
  assessor: "https://maps.clarkcountynv.gov/assessor/AssessorParcelDetail/site.aspx",
  permits: "https://dsconline.cityofhenderson.com/",
  nrs116: "https://www.leg.state.nv.us/nrs/nrs-116.html#NRS116Sec4109",
  nredBrochures: "https://red.nv.gov/Content/CIC/Brochures/",
  h215: "https://henderson215.com/schedule/",
  rtc111: "https://rtcws.rtcsnv.com/routepdf/111.pdf",
  district: "https://shopthedistrictgvr.com/about",
  multigen:
    "https://www.cityofhenderson.com/Home/Components/FacilityDirectory/FacilityDirectory/162/783",
  paseoVerdeLibrary: "https://hendersonlibraries.com/locations/paseo-verde-library",
  greenValleyLibrary: "https://hendersonlibraries.com/locations/green-valley-library",
  galleria: "https://www.galleriaatsunset.com/location",
  gvrResort: "https://www.greenvalleyranch.com/",
};

// --- The three parts, compared ---------------------------------------------

type Part = {
  name: string;
  aka?: string;
  homes: string;
  nearby: string;
  check: string;
};

const PARTS: Part[] = [
  {
    name: "Original Green Valley",
    aka: "Listing sites often say “Green Valley North”",
    homes:
      "The oldest part of the master plan, which opened in 1978. Many separate, stand-alone HOAs and no single master association on the city’s HOA map.",
    nearby:
      "Green Valley Library and the Galleria at Sunset on the north end; Green Valley Park and Pecos Legacy Park off Pecos; the Pittman Wash Trail at Arroyo Grande.",
    check:
      "Condition. The oldest homes have had the longest for roofs, plumbing and HVAC to age, so look at permit history and what’s been replaced.",
  },
  {
    name: "Green Valley South",
    homes:
      "A named master association, Green Valley South Owners Association No. 1, with its own sub-associations (Tapatio, Stone Canyon and Copper Ridge among them). Mapped roughly around Pecos Road and Wigwam Parkway.",
    nearby:
      "Pecos Road runs through it, and RTC Route 111 runs Pecos and Green Valley Parkway. The 215 and Green Valley Ranch are a short drive south.",
    check:
      "Dues. A home here can carry a master assessment plus a sub-association assessment. Get both numbers before you compare it with a home elsewhere.",
  },
  {
    name: "Green Valley Ranch",
    homes:
      "Its own city master-plan area, on both sides of the 215. Its master association has 17 sub-associations on the city map, nearly all of them gated.",
    nearby:
      "The District at Green Valley Ranch, Green Valley Ranch Resort, Paseo Vista Park, and the 215 at Green Valley Parkway (Exit 5).",
    check:
      "The 215 work. Green Valley Parkway at the 215 is being rebuilt into a diverging diamond through mid-2028. Drive it at your commute hour.",
  },
];

// --- Sources ----------------------------------------------------------------

const sources: AreaSource[] = [
  {
    label: "City of Henderson GIS: Master Plans layer",
    url: "https://maps.cityofhenderson.com/arcgis/rest/services/public/OpenDataDevelopment/MapServer/3",
    used: "Separate “Green Valley” and “Green Valley Ranch” master-plan areas; no “Green Valley North” or “South” master plan.",
  },
  {
    label: "City of Henderson GIS: HOA layer",
    url: "https://maps.cityofhenderson.com/arcgis/rest/services/public/HOAs/MapServer/1",
    used: "Green Valley South Owners Association No. 1; Green Valley Ranch Community Association and its gated sub-associations; stand-alone HOAs in original Green Valley.",
  },
  {
    label: "City of Henderson: Home Owners Associations map",
    url: LINKS.hoaMap,
    used: "Public map readers can use to find the association(s) for an address.",
  },
  {
    label: "City of Henderson: My Neighborhood map",
    url: LINKS.myNeighborhood,
    used: "Address-level lookup for city services and boundaries.",
  },
  {
    label: "Wikipedia: Green Valley, Henderson (and its Henderson Home News citations)",
    url: "https://en.wikipedia.org/wiki/Green_Valley,_Henderson",
    used: "Developer (American Nevada Corporation), planning by 1973, 1978 opening.",
  },
  {
    label: "KTNV: Green Valley Ranch Resort celebrates 20th anniversary",
    url: "https://www.ktnv.com/news/green-valley-ranch-resort-celebrates-20th-anniversary",
    used: "Resort opening date, 18 December 2001.",
  },
  {
    label: "The District at Green Valley Ranch: About",
    url: LINKS.district,
    used: "Address (2240 Village Walk Dr.), open-air shopping and dining, splash pad.",
  },
  {
    label: "City of Henderson: Henderson Multigenerational Center",
    url: LINKS.multigen,
    used: "Address and facilities (three pools, fitness center, climbing wall, suspended track).",
  },
  {
    label: "Henderson Libraries: Paseo Verde Library",
    url: LINKS.paseoVerdeLibrary,
    used: "Address (280 S. Green Valley Pkwy.) and location near Lee’s Family Forum.",
  },
  {
    label: "Henderson Libraries: Green Valley Library",
    url: LINKS.greenValleyLibrary,
    used: "Address (2797 N. Green Valley Pkwy.).",
  },
  {
    label: "Galleria at Sunset: Location",
    url: LINKS.galleria,
    used: "Address (1300 W. Sunset Rd.).",
  },
  {
    label: "City of Henderson: park and trail facility pages",
    url: CITY_FACILITY(194),
    used: "Amargosa Trail (10 miles, primarily paved); also Green Valley Park, Pecos Legacy Park, Arroyo Grande Sports Complex & Pittman Wash Trail, Paseo Verde Park, Paseo Verde/Amargosa Trailhead and Paseo Vista Park pages.",
  },
  {
    label: "City of Henderson: Parks & Trails map",
    url: LINKS.parksMap,
    used: "Interactive park and trail map linked for readers.",
  },
  {
    label: "Henderson 215 Project: schedule",
    url: LINKS.h215,
    used: "Project window (Q2 2025–Q2 2028), pedestrian bridge and diverging diamond timing, current I-215 Trail closure.",
  },
  {
    label: "FOX5: 215 Beltway widening and Green Valley Parkway revamp reach halfway point (22 Oct 2026)",
    url: "https://www.fox5vegas.com/2026/10/22/cone-zone-215-beltway-widening-green-valley-parkway-revamp-reach-halfway-point/",
    used: "Pedestrian bridge at Village Walk Drive; street-level crossing ends once it opens.",
  },
  {
    label: "AARoads: I-215 West (Nevada)",
    url: "https://www.aaroads.com/guides/i-215-west-nv",
    used: "Exit numbers for Stephanie, Valle Verde, Green Valley Pkwy and Pecos/St. Rose.",
  },
  {
    label: "RTC: Route 111 Green Valley/Pecos timetable (1 Aug 2026)",
    url: LINKS.rtc111,
    used: "Route along Pecos and Green Valley Pkwy, with a Green Valley Ranch Resort timepoint.",
  },
  {
    label: "CCSD: Zoning",
    url: LINKS.ccsdZoning,
    used: "Official school-zoning address search.",
  },
  {
    label: "CCSD: Attendance Zone Advisory Commission",
    url: LINKS.azac,
    used: "Annual boundary-change cycle (proposals Nov–Dec, recommendations Jan–Mar).",
  },
  {
    label: "Nevada Revised Statutes 116.4109 (resales of units)",
    url: LINKS.nrs116,
    used: "HOA resale package contents and the five-day cancellation window.",
  },
  {
    label: "Nevada Real Estate Division: CIC brochures",
    url: LINKS.nredBrochures,
    used: "State buyer information about HOAs.",
  },
];

// ---------------------------------------------------------------------------

export default function GreenValleyPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Henderson · Neighborhood Guide",
        headline: "Living in Green Valley, Henderson",
        subheadline:
          "Neighborhoods, homes, and everyday life in Henderson’s original master plan, and why the part of Green Valley you buy in matters more than the name.",
        ...(PHOTOS.hero
          ? { image: PHOTOS.hero.src, imageAlt: PHOTOS.hero.alt }
          : {}),
        backLink: { label: "Henderson", href: "/neighborhoods/henderson" },
        ctas: [
          { label: "Compare the three parts", href: "#parts", variant: "tertiary" },
        ],
      }}
      relatedStories={{
        heading: "Read these next",
        intro:
          "Green Valley is one piece of Henderson. These put it in context.",
        columns: 3,
        stories: [
          {
            name: "Henderson",
            href: "/neighborhoods/henderson",
            category: "Area guide",
            dek: "The whole city on one real map, from Water Street to Inspirada, Anthem and Lake Las Vegas.",
          },
          {
            name: "Summerlin vs. Henderson",
            href: "/guides/summerlin-vs-henderson",
            category: "Comparison",
            dek: "The comparison most people moving here are actually making.",
          },
          {
            name: "Henderson vs. Southwest Las Vegas",
            href: "/guides/henderson-vs-southwest-las-vegas",
            category: "Comparison",
            dek: "An incorporated city against an informal name for a stretch of county.",
          },
        ],
      }}
      ctas={{
        heading: "Touring Green Valley?",
        body:
          "Tell me where you work and what you want nearby, and I'll help you narrow down which part of Green Valley to tour first. If it isn't the right fit, I'll say so.",
        buttons: [
          { label: "Ask Mikey about Green Valley", href: "/contact", variant: "primary" },
          { label: "Search homes", href: "/search", variant: "secondary" },
        ],
        footnote: (
          <>
            Comparing it with the rest of the city?{" "}
            <Link
              href="/neighborhoods/henderson"
              className="text-lvinit-blue underline underline-offset-4"
            >
              Read the Henderson guide
            </Link>
            .
          </>
        ),
      }}
    >
      <StoryLede
        kicker="Henderson · Neighborhood Guide"
        lead="Green Valley is the established middle of Henderson: west-central, running roughly from Sunset Road down past the 215, with Green Valley Parkway through the middle of it. It's the closest part of Henderson to the rest of the valley, and it's resale territory."
      >
        <p className="mt-6 text-body-lg text-lvinit-warmgray">
          The catch is that{" "}
          <span className="text-lvinit-black">
            &ldquo;Green Valley&rdquo; on a listing can mean three different
            things.
          </span>{" "}
          The original 1978 master plan, the Green Valley South association, and
          Green Valley Ranch all share the name. They were built at different
          times, they&rsquo;re organized under different HOA setups, and they
          sit on different sides of the 215. The part you&rsquo;re in decides
          how old the house is, how many associations you pay, and what your
          drive looks like. That matters more than the name does.
        </p>
      </StoryLede>

      {/* ---------------------------------------------------------------- */}
      {/* 1. WHAT THE NAME MEANS                                            */}
      {/* ---------------------------------------------------------------- */}

      <StorySection id="name" heading="What “Green Valley” means on a listing">
        <p className="text-body-lg text-lvinit-warmgray">
          Green Valley was developed by American Nevada Corporation, which was
          planning it by 1973, and it opened in 1978. It was Southern
          Nevada&rsquo;s first big master-planned community, and it filled in
          over the following decades. That&rsquo;s why one name covers homes
          built years apart.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The City of Henderson&rsquo;s own GIS keeps{" "}
          <span className="text-lvinit-black">
            two separate master-plan areas: &ldquo;Green Valley&rdquo; and
            &ldquo;Green Valley Ranch.&rdquo;
          </span>{" "}
          That&rsquo;s the closest thing to an official line. Everything else
          is a name people use:
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Green Valley (the original)
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          The city&rsquo;s Green Valley area runs from about the Sunset Road
          area in the north down toward Pebble Road and Wigwam Parkway, with
          Green Valley Parkway, Pecos Road and Valle Verde Drive as the north–south
          roads you&rsquo;ll orient by. Listing sites and data vendors often
          call the northern part &ldquo;Green Valley North.&rdquo; The city
          doesn&rsquo;t use that name anywhere, so treat it as a search label,
          not a place.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Green Valley South
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          This one is real, but it&rsquo;s an HOA name, not a city area. The
          city&rsquo;s HOA map lists a master association called Green Valley
          South Owners Association No. 1, with sub-associations under it. Its
          mapped area sits roughly around Pecos Road and Wigwam Parkway. If a
          listing says Green Valley South, check the HOA map to see whether
          that association actually covers the house.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Green Valley Ranch
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          The newer, southern piece and its own master-plan area on the
          city&rsquo;s map. It straddles the 215 at Green Valley Parkway, with
          Valle Verde Drive along much of its eastern side. Its master
          association, the Green Valley Ranch Community Association, dates to
          1994 in the city&rsquo;s records. Green Valley Ranch Resort opened
          here in December 2001, and The District sits right by the freeway.
          People shorten it to &ldquo;GVR.&rdquo;
        </p>

        <p className="mt-10 text-body-lg text-lvinit-warmgray">
          <span className="text-lvinit-black">
            Every road line above is approximate.
          </span>{" "}
          No official source describes these boundaries street by street. To
          settle a specific address, put it into the city&rsquo;s{" "}
          <Ext href={LINKS.myNeighborhood}>My Neighborhood map</Ext> and its{" "}
          <Ext href={LINKS.hoaMap}>HOA map</Ext>. Those two answer which master
          plan and which associations you&rsquo;re actually buying into.
        </p>
      </StorySection>

      {/* ---------------------------------------------------------------- */}
      {/* 2. WHAT CHANGES                                                   */}
      {/* ---------------------------------------------------------------- */}

      <StorySection id="parts" heading="What changes from one part to another">
        <p className="text-body-lg text-lvinit-warmgray">
          Here&rsquo;s the short version of each part: what you&rsquo;ll run
          into on a tour, what&rsquo;s nearby, and the one thing I&rsquo;d
          check before falling for a house there.
        </p>

        {/* Desktop/tablet: a compact table. */}
        <div className="mt-8 hidden overflow-x-auto sm:block lg:-mx-[110px]">
          <table className="w-full min-w-[620px] border-collapse text-left text-body text-lvinit-warmgray">
            <caption className="sr-only">
              Green Valley, Green Valley South and Green Valley Ranch compared:
              homes and streets, nearby places, and what to check on a tour
            </caption>
            <thead>
              <tr className="border-b border-lvinit-black">
                <th scope="col" className="w-[22%] py-3 pr-4 align-bottom text-caption uppercase tracking-wide text-lvinit-black">
                  Part
                </th>
                <th scope="col" className="py-3 pr-4 align-bottom text-caption uppercase tracking-wide text-lvinit-black">
                  Homes &amp; streets
                </th>
                <th scope="col" className="py-3 pr-4 align-bottom text-caption uppercase tracking-wide text-lvinit-black">
                  Nearby
                </th>
                <th scope="col" className="py-3 align-bottom text-caption uppercase tracking-wide text-lvinit-black">
                  Check on a tour
                </th>
              </tr>
            </thead>
            <tbody>
              {PARTS.map((p) => (
                <tr key={p.name} className="border-b border-lvinit-lightgray align-top">
                  <th scope="row" className="py-4 pr-4 font-normal text-lvinit-black">
                    <span className="font-display font-bold">{p.name}</span>
                    {p.aka && (
                      <span className="mt-1 block text-caption text-lvinit-warmgray">
                        {p.aka}
                      </span>
                    )}
                  </th>
                  <td className="py-4 pr-4">{p.homes}</td>
                  <td className="py-4 pr-4">{p.nearby}</td>
                  <td className="py-4">{p.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phone: the same content stacked, so nothing scrolls sideways. */}
        <div className="mt-8 space-y-8 sm:hidden">
          {PARTS.map((p) => (
            <article key={p.name} className="border-t border-lvinit-black pt-4">
              <h3 className="font-display text-subhead font-bold text-lvinit-black">
                {p.name}
              </h3>
              {p.aka && (
                <p className="mt-1 text-caption text-lvinit-warmgray">{p.aka}</p>
              )}
              <dl className="mt-4 space-y-4 text-body text-lvinit-warmgray">
                <div>
                  <dt className="text-caption uppercase tracking-wide text-lvinit-black">
                    Homes &amp; streets
                  </dt>
                  <dd className="mt-1">{p.homes}</dd>
                </div>
                <div>
                  <dt className="text-caption uppercase tracking-wide text-lvinit-black">
                    Nearby
                  </dt>
                  <dd className="mt-1">{p.nearby}</dd>
                </div>
                <div>
                  <dt className="text-caption uppercase tracking-wide text-lvinit-black">
                    Check on a tour
                  </dt>
                  <dd className="mt-1">{p.check}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-8 text-body-lg text-lvinit-warmgray">
          The pattern underneath: as you move from the original
          Green Valley toward Green Valley Ranch, the homes get newer, the HOA
          setup goes from many stand-alone associations to a master
          association with gated sub-associations, and daily life shifts toward
          the 215 and The District. None of that makes one part better. It
          means you&rsquo;re comparing different houses even when the listings
          say the same name.
        </p>
      </StorySection>

      {PHOTOS.residential.length > 0 && (
        <StoryGallery images={PHOTOS.residential} />
      )}

      {/* ---------------------------------------------------------------- */}
      {/* 3. AN ORDINARY WEEKDAY                                            */}
      {/* ---------------------------------------------------------------- */}

      <StorySection id="weekday" heading="What an ordinary weekday looks like">
        <p className="text-body-lg text-lvinit-warmgray">
          Most of Green Valley runs on one road. Green Valley Parkway goes
          north–south through the whole area, from the Sunset Road end down
          through Green Valley Ranch, and the errands, the library, the rec
          center and the freeway are mostly on it or just off it.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Getting out: the 215
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          The 215 crosses the southern part of Green Valley. You get on at
          Stephanie Street (Exit 3), Valle Verde Drive (3B), Green Valley
          Parkway (Exit 5) or Pecos Road/St. Rose Parkway (Exit 6), depending
          on which part you live in. From the north end of the original Green
          Valley, Sunset Road toward the Galleria is often the more natural way
          out.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          <span className="text-lvinit-black">
            The stretch between Pecos and Stephanie is a work zone until
            2028.
          </span>{" "}
          The{" "}
          <Ext href={LINKS.h215}>Henderson 215 Project</Ext> is widening it and
          rebuilding all four of those interchanges. Its published schedule runs
          from the second quarter of 2025 to the second quarter of 2028. The
          pedestrian bridge over Green Valley Parkway at Village Walk Drive is
          scheduled through the second quarter of 2027. The diverging diamond
          at Green Valley Parkway is scheduled from early 2027 to mid-2028. As
          of early December 2026, the I-215 Trail is closed between Valle Verde
          and St. Rose for the bridge work. If you&rsquo;re buying in Green
          Valley Ranch, that&rsquo;s your front door for the next couple of
          years.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          North end: library, mall, ball fields
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          In the original Green Valley, the{" "}
          <Ext href={LINKS.greenValleyLibrary}>Green Valley Library</Ext> is at
          2797 N. Green Valley Parkway, and the{" "}
          <Ext href={LINKS.galleria}>Galleria at Sunset</Ext> is at 1300 W.
          Sunset Road. For outdoor time,{" "}
          <Ext href={CITY_FACILITY(238)}>Green Valley Park</Ext> (370 N. Pecos
          Rd.) and <Ext href={CITY_FACILITY(275)}>Pecos Legacy Park</Ext> (150
          Pecos Rd.) have ball fields and courts. The{" "}
          <Ext href={CITY_FACILITY(198)}>
            Arroyo Grande Sports Complex
          </Ext>{" "}
          (298 Arroyo Grande Blvd.) has a dog park, disc golf and a connection
          to the Pittman Wash Trail.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          The middle: the Multigen, a library and an arena
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          On South Green Valley Parkway near Paseo Verde Parkway, three public
          buildings sit within a few addresses of each other. The{" "}
          <Ext href={LINKS.multigen}>Henderson Multigenerational Center</Ext>{" "}
          (250 S. Green Valley Pkwy.) has three pools, a fitness center, a
          climbing wall and a suspended track. The{" "}
          <Ext href={LINKS.paseoVerdeLibrary}>Paseo Verde Library</Ext> is at
          280, and Lee&rsquo;s Family Forum is at 200. On a weekday, this cluster is the
          errand-and-exercise stop for a lot of Green Valley, whichever part
          you live in.
        </p>
        {PHOTOS.forum && (
          <figure className="mt-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-lvinit-lightgray">
              <Image
                src={PHOTOS.forum.src}
                alt={PHOTOS.forum.alt}
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-cover"
              />
            </div>
            {PHOTOS.forum.caption && (
              <figcaption className="mt-3 text-caption text-lvinit-warmgray">
                {PHOTOS.forum.caption}
              </figcaption>
            )}
          </figure>
        )}

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Trails along Paseo Verde
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          Paseo Verde Parkway is the east–west road that ties the middle of
          Green Valley to Green Valley Ranch, and it has the trail access. The
          city&rsquo;s <Ext href={CITY_FACILITY(194)}>Amargosa Trail</Ext> is
          about 10 miles, mostly paved, with a trailhead at Paseo Verde Park.
          There&rsquo;s also a{" "}
          <Ext href={CITY_FACILITY(271)}>Paseo Verde/Amargosa Trailhead</Ext>{" "}
          at 804 Paseo Verde Pkwy. Further west in Green Valley Ranch,{" "}
          <Ext href={CITY_FACILITY(273)}>Paseo Vista Park</Ext> (2505 Paseo
          Verde Pkwy.) has a dog park and a splash pad. The city lists park
          upgrades at{" "}
          <Ext href={CITY_FACILITY(269)}>Paseo Verde Park</Ext> with an
          estimated finish in late 2026, so check the page before you plan
          around it. The city&rsquo;s{" "}
          <Ext href={LINKS.parksMap}>parks and trails map</Ext> shows how they
          connect.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          South end: The District
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          <Ext href={LINKS.district}>The District at Green Valley Ranch</Ext>{" "}
          (2240 Village Walk Dr.) is the open-air shopping and dining center by
          the 215, and{" "}
          <Ext href={LINKS.gvrResort}>Green Valley Ranch Resort</Ext> is next
          to it on Paseo Verde Parkway. The District is the one place in Green
          Valley where an evening can be park-once-and-walk: restaurants,
          patios, a splash pad, a courtyard. For Green Valley Ranch, it&rsquo;s
          the default dinner, coffee and errand stop. From the original Green
          Valley, it&rsquo;s a drive down the parkway.
        </p>
      </StorySection>

      {PHOTOS.district.length > 0 && <StoryGallery images={PHOTOS.district} />}

      <StorySection>
        <p className="text-body-lg text-lvinit-warmgray">
          <span className="text-lvinit-black">If you don&rsquo;t drive every trip:</span>{" "}
          RTC <Ext href={LINKS.rtc111}>Route 111 (Green Valley/Pecos)</Ext>{" "}
          runs along Pecos Road and Green Valley Parkway, with timepoints at
          Pecos and Sunset, Green Valley Parkway and Warm Springs, and Green
          Valley Ranch Resort. It&rsquo;s useful if a stop is near your
          front door. Most weekdays here still start with a car.
        </p>
      </StorySection>

      {/* ---------------------------------------------------------------- */}
      {/* 4. ADDRESS-LEVEL CHECKS                                           */}
      {/* ---------------------------------------------------------------- */}

      <StorySection id="checks" heading="What to check at the address level">
        <p className="text-body-lg text-lvinit-warmgray">
          Two houses half a mile apart in Green Valley can differ by a decade
          or more of age, by an extra association, and by which freeway ramp
          you use. Run these four checks on every address before you get
          attached.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          1. Home age and condition
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          Get the year built from the{" "}
          <Ext href={LINKS.assessor}>Clark County Assessor&rsquo;s parcel record</Ext>
          , not the listing. Then look up the address in the city&rsquo;s{" "}
          <Ext href={LINKS.permits}>permit portal</Ext> for permitted work on
          roofs, water heaters, HVAC or remodels. In the original Green Valley,
          a house can be pushing fifty years old. What&rsquo;s been replaced
          matters more than the paint, and your inspection should go after the
          systems.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          2. HOA obligations, all of them
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          Look the address up on the city&rsquo;s{" "}
          <Ext href={LINKS.hoaMap}>HOA map</Ext> to see whether there&rsquo;s a
          master association, a sub-association, both, or neither. In Green
          Valley South and Green Valley Ranch, two layers are common, and gated
          communities carry gate rules and costs on top. Under{" "}
          <Ext href={LINKS.nrs116}>Nevada law (NRS 116.4109)</Ext>, the seller
          has to give you a resale package with the governing documents,
          budget, reserves summary and fees. You then have{" "}
          <span className="text-lvinit-black">
            until midnight of the fifth calendar day after you receive it
          </span>{" "}
          to cancel in writing. Read it in those five days. The Nevada Real
          Estate Division&rsquo;s{" "}
          <Ext href={LINKS.nredBrochures}>HOA buyer brochures</Ext> explain the
          rest.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          3. School assignments
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          Don&rsquo;t go by the neighborhood name or the listing. Look up the
          exact address on CCSD&rsquo;s{" "}
          <Ext href={LINKS.ccsdZoning}>official zoning search</Ext>, which
          tells you which schools the address is zoned for. Boundaries change:
          CCSD&rsquo;s{" "}
          <Ext href={LINKS.azac}>Attendance Zone Advisory Commission</Ext> takes
          proposals in November and December and makes recommendations from
          January to March. If you&rsquo;re buying in winter, check what&rsquo;s
          on the table for the next school year too.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          4. The route to work
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          Figure out which on-ramp the house actually uses. A home north of
          Warm Springs and a home in Green Valley Ranch leave Green Valley by
          different roads. Then drive it at the hour you&rsquo;d really
          commute, through the{" "}
          <Ext href={LINKS.h215}>215 work zone</Ext> if that&rsquo;s your way
          out. A Sunday drive won&rsquo;t show you a weekday commute.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          On prices, and why there isn&rsquo;t a number here
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          I&rsquo;m not publishing a &ldquo;Green Valley median price.&rdquo;
          The city&rsquo;s Green Valley and Green Valley Ranch areas cross ZIP
          code lines (Green Valley Ranch alone touches three), so ZIP-level
          figures mix Green Valley with places that aren&rsquo;t. Nobody
          publishes a dated, sourced figure for these areas as the city draws
          them. A number without a defined area and a date is worse than no
          number. For real pricing, compare current listings and recent closed
          sales on the{" "}
          <Link href="/search" className={linkClass}>
            home search
          </Link>
          . Asking prices and sold prices are different numbers, and the sold
          ones are what matter.
        </p>
      </StorySection>

      <LocalsNote id="locals-note">
        <p className="text-body-lg text-lvinit-black">
          The listing name is the least useful fact on a Green Valley listing.
          The year built, the HOA layers, and the on-ramp tell you far more.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you only have time for one check before a showing, pull the
          address up on the city&rsquo;s HOA map. Whether it shows one
          association, two, or a gate tells you a lot about which part of Green
          Valley you&rsquo;re really looking at.
        </p>
      </LocalsNote>

      {/* ---------------------------------------------------------------- */}
      {/* 5. HOW TO TOUR IT                                                 */}
      {/* ---------------------------------------------------------------- */}

      <StorySection id="tour" heading="How to tour Green Valley in one afternoon">
        <p className="text-body-lg text-lvinit-warmgray">
          This route uses public stops only and runs north to south, so the
          differences show up in order. Between stops, turn off the main road
          into a couple of residential streets in each part and look at
          the trees, the walls and the gates.
        </p>
        <ol className="mt-8 space-y-6">
          {[
            {
              stop: "Green Valley Library, 2797 N. Green Valley Pkwy.",
              why: "Start at the north end of the original Green Valley. Drive the streets east and west of the parkway here first: this is the oldest part of the plan.",
            },
            {
              stop: "Pecos Road, south toward Wigwam Parkway",
              why: "Swing over to Pecos and head south. Roughly here is where the city’s HOA map shows the Green Valley South association. Notice where entry monuments and association signs change.",
            },
            {
              stop: "Henderson Multigenerational Center, 250 S. Green Valley Pkwy.",
              why: "Back on the parkway, park and walk in. With the Paseo Verde Library at 280, this is the everyday hub for much of Green Valley.",
            },
            {
              stop: "Paseo Verde/Amargosa Trailhead, 804 Paseo Verde Pkwy.",
              why: "Walk ten minutes of the Amargosa Trail to see how the trail runs behind the neighborhoods.",
            },
            {
              stop: "The District at Green Valley Ranch, 2240 Village Walk Dr.",
              why: "Cross into Green Valley Ranch. Park once, walk the District, and look at the 215 work at Green Valley Parkway from street level.",
            },
            {
              stop: "Paseo Vista Park, 2505 Paseo Verde Pkwy.",
              why: "End in Green Valley Ranch proper. Drive the streets around the park and count the gates. Then, if you can, drive home the way you'd commute.",
            },
          ].map((s, i) => (
            <li key={s.stop} className="flex gap-5">
              <span className="font-display text-subhead font-bold text-lvinit-blue tabular-nums">
                {i + 1}
              </span>
              <div>
                <p className="text-body-lg font-medium text-lvinit-black">{s.stop}</p>
                <p className="mt-1 text-body-lg text-lvinit-warmgray">{s.why}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-body-lg text-lvinit-warmgray">
          By the end you&rsquo;ll know which part fits you. That&rsquo;s the
          time to look at specific listings. If you&rsquo;re still deciding
          between Green Valley and somewhere else entirely,{" "}
          <Link href="/neighborhoods/henderson" className={linkClass}>
            LVINIT&rsquo;s Henderson guide
          </Link>{" "}
          lays out how it compares with Anthem, Inspirada, Cadence and the rest
          of the city.
        </p>
      </StorySection>

      <Container className="pb-6">
        <p className="mx-auto max-w-[680px] text-caption text-lvinit-warmgray">
          Facility details, the 215 schedule and trail status were checked on
          3 December 2026 and will change. Confirm hours and closures with the
          City of Henderson or the venue before you go. Area lines on this page
          are approximate; the city&rsquo;s maps are the authority for any
          specific address.
        </p>
      </Container>

      <AreaSources checked="Checked 3 December 2026" sources={sources} />
    </StoryPage>
  );
}
