import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT: The Reserve at Red Rock Canyon, a 64-room boutique
// hotel planned on the former Bonnie Springs Ranch off SR-159. Built by the
// LVINIT Daily Publisher (2026-12-19) from Local Radar primary assignment
// LR-RESERVE-AT-RED-ROCK-CANYON-BONNIE-SPRINGS-HOTEL.
//
// FACT DISCIPLINE (verified this run, 2026-12-19):
// - County staff report UC-26-0725 (PRIMARY, read in full this run; Dec 16
//   Zoning Commission agenda): owner Reserve at Red Rock Canyon, LLC et al.;
//   applicant BSR 6276, LLC; 22.37 acres, RS80, Red Rock Overlay; south of
//   Bonnie Springs Rd, west of Gunfighter Ln; 64 rooms; 1-2 stories; up to
//   35 ft; 201,813 sq ft total (hotel bldg + basement 97,794; spa 19,831;
//   founders club 12,614; events center 11,216); 2-story hotel building,
//   19 one-bedroom and 5 two-bedroom cottages, four 4-plexes and one 5-plex;
//   founders' club, events center, wine pavilion, pool bar/grill,
//   exhibit/retail, spa, guard house; requests: live-entertainment use
//   permit, rear setback 50 -> 20 ft, parking 329 where 134 max (432 total
//   with 82 underground + 21 accessible); staff recommended DENIAL of every
//   part (25,818 sq ft approved under ADR-18-900608; outdoor live
//   entertainment not confined; parking incompatible with rural area;
//   wastewater plant location); Red Rock CAC recommended approval with no
//   outdoor live music after 10 p.m. and alternatives to asphalt; history
//   (1991 District Court motel right; 1991-1997 petting zoo/western town/
//   miniature railroad approvals; Dec 2023 18-lot map on 64 acres, lots 1 and
//   18 = 17.86 acres for the hotel; BLM parcel parking lot; private streets);
//   draft "if approved" conditions (2 years to commence; future wastewater
//   plant needs its own permit; coordinate BLM parking lot).
// - Legistar file 26-0725-121626 (read this run): Dec 16 action still shows
//   "Not available". Approval is therefore attributed to KLAS.
// - KLAS / 8 News Now, John Langeler, Dec 16 (read via Yahoo republication):
//   approved at Wednesday's zoning commission meeting after brief discussion;
//   Joel Laub and partners bought Bonnie Springs in 2019; 64-room hotel plus
//   16 large homes; amphitheater and restaurant; Laub hopes for a 2029 grand
//   opening; Save Red Rock opposes a man-made pond Laub says is a firefighting
//   dip pond requested by the Nevada Division of Forestry; site surrounded by
//   state and federal land.
// OMITTED: vote count and any added conditions (not posted), pond size
//   (Sun story unread), hotel brand/operator (none named), whether amenities
//   will be open to non-guests, construction start/financing.
// IMAGERY: no first-party Bonnie Springs / SR-159 photo in the Media Image
//   Library (54 images searched) and none added the morning of the run.
//   KLAS/county renderings are not ours and are not used. Photoless hero; card
//   uses a generated editorial cover. No image-library usage applies.
//   node scripts/generate-guide-cover.mjs --slug bonnie-springs-ranch-reserve-at-red-rock-canyon-hotel-plan \
//     --category "Local Feature" --subject "Bonnie Springs" \
//     --out bonnie-springs-reserve-red-rock-hotel-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/bonnie-springs-ranch-reserve-at-red-rock-canyon-hotel-plan";
const TITLE =
  "What’s Being Built at the Old Bonnie Springs Ranch: A 64-Room Red Rock Hotel, Approved Over County Staff’s Objections";
const SRC = {
  staff:
    "https://clark.legistar.com/View.ashx?M=F&ID=16197663&GUID=B818C962-50FC-4764-B9BF-F09908DD8B08",
  file: "https://clark.legistar.com/LegislationDetail.aspx?ID=8344701&GUID=89CDA1AB-EE11-46FC-BC15-4AF75254E986",
  klas: "https://www.8newsnow.com/news/local-news/clark-county-approves-boutique-hotel-at-former-bonnie-springs-ranch/",
};
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const meta: StoryMeta = {
  title: "Bonnie Springs Ranch Hotel Plan: The Reserve at Red Rock Canyon | LVINIT",
  headline: TITLE,
  description:
    "Clark County zoning commissioners approved a 64-room boutique hotel with cottages, a spa and an events center on the former Bonnie Springs Ranch near Red Rock, over a staff recommendation to deny. What's planned and why staff objected.",
  path: PATH,
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Bonnie Springs Ranch hotel plan", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const buildings = [
  { name: "Main hotel building (with basement)", size: "97,794 sq ft" },
  { name: "Spa", size: "19,831 sq ft" },
  { name: "Founders’ club", size: "12,614 sq ft" },
  { name: "Events center", size: "11,216 sq ft" },
];

export default function BonnieSpringsHotelPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The rustic Old West stop on the Red Rock drive is set to become a 64-room resort with cottages, a spa and an events center. County planners said it’s too big for the area. Commissioners approved it anyway, KLAS reports.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on the Red Rock side of the valley.",
        stories: [
          {
            name: "The Red Rock Legacy Trail",
            href: "/guides/red-rock-legacy-trail-summerlin-las-vegas",
            category: "Local Feature",
            dek: "The paved path heading toward Red Rock, with a later phase ending at Bonnie Springs Rd.",
          },
          {
            name: "Living in Southwest Las Vegas",
            href: "/neighborhoods/southwest-las-vegas",
            category: "Neighborhoods",
            dek: "The fast-growing side of the valley closest to SR-159.",
          },
          {
            name: "Living in Summerlin",
            href: "/neighborhoods/summerlin",
            category: "Neighborhoods",
            dek: "The master-planned community on Red Rock's doorstep.",
          },
        ],
      }}
      ctas={{
        heading: "Curious what's changing out toward Red Rock?",
        body:
          "I keep an eye on what's getting built on the west side of the valley. If you're thinking about living out this way, ask me what I'm seeing.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you drove State Route 159 before 2019, you probably remember Bonnie Springs Ranch: the Western-themed replica town with a petting zoo and horseback riding between the Red Rock Scenic Loop and the village of Blue Diamond. Now there’s a real plan for what replaces it. On Dec. 16, Clark County’s Zoning Commission approved The Reserve at Red Rock Canyon, a 64-room boutique hotel with cottages, a spa, an events center and a wine pavilion on about 22 acres of the old ranch, KLAS-TV reported. County planning staff had recommended denying it. Here’s what’s planned, why staff objected, and what’s still unknown."
      />

      <StorySection heading="What happened on Dec. 16">
        <p className="text-body-lg text-lvinit-warmgray">
          The project was item 34 on the county&rsquo;s Dec. 16 zoning
          agenda. KLAS reported that it got the approval it needed after a
          brief discussion. As of Dec. 19, the county&rsquo;s official
          record for the item still listed the action as &ldquo;not
          available,&rdquo; so the vote count and any conditions commissioners
          added aren&rsquo;t public yet. We&rsquo;ll update this page when
          they are.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          What the county was asked to approve, according to its staff
          report: a design review for the hotel and everything that goes with
          it, a use permit for live entertainment, and two waivers, one
          shrinking the rear setback from 50 feet to 20 feet and one allowing
          far more parking than the code normally permits.
        </p>
      </StorySection>

      <StorySection muted heading="What's planned">
        <p className="text-body-lg text-lvinit-warmgray">
          The site is 22.37 acres south of Bonnie Springs Road and west of
          Gunfighter Lane, inside the county&rsquo;s Red Rock Overlay, the
          set of rules meant to keep development along this corridor rural
          and low. Buildings would be one or two stories and top out at 35
          feet. The plans call for:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>A two-story main hotel building with underground parking</li>
          <li>19 one-bedroom cottages and 5 two-bedroom cottages</li>
          <li>Suites in four fourplex buildings and one five-plex</li>
          <li>A spa with its own guest rooms</li>
          <li>A founders&rsquo; club and an events center</li>
          <li>A wine pavilion and a pool bar and grill</li>
          <li>A small exhibit and retail building and a guard house</li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          That adds up to 201,813 square feet of buildings. The biggest
          pieces:
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {buildings.map((b) => (
            <div key={b.name} className="border-t-2 border-lvinit-blue pt-4">
              <p className="text-body font-semibold text-lvinit-black">{b.name}</p>
              <p className="mt-1 text-body text-lvinit-warmgray">{b.size}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Developer Joel Laub, whose group bought Bonnie Springs in 2019, told
          KLAS the hotel is meant to be &ldquo;the antithesis of the
          Strip&rdquo;: quiet, dark skies, a place to stay in the canyon. KLAS
          also reports the plan includes an amphitheater and a restaurant,
          and Laub is hoping for a grand opening in 2029. Treat that as a
          goal, not a schedule. No construction start date has been announced.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          No hotel brand or operator has been named, and nothing we read says
          whether the spa, restaurant or wine pavilion will be open to people
          who aren&rsquo;t staying there. The applicant did tell the county
          the resort is &ldquo;designed to attract both local residents and
          visitors traveling to the Red Rock area,&rdquo; with weddings and
          events in mind.
        </p>
      </StorySection>

      <StorySection heading="Why county staff said no">
        <p className="text-body-lg text-lvinit-warmgray">
          Planning staff recommended denial of every piece of the request.
          Their main argument was scale. In 2018 the county signed off on a
          plan for the existing ranch with about 25,818 square feet of
          buildings. This plan is 201,813, nearly eight times that. Staff
          wrote that it isn&rsquo;t compatible with &ldquo;the rural nature
          of the surrounding area&rdquo; and could bring more traffic.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Parking.</span> The code
            allows up to 134 spaces here. The plan shows 329 counted spaces,
            plus 82 underground and 21 accessible, for 432 in all. Staff
            called that much surface parking a poor fit for a rural area.
          </li>
          <li>
            <span className="text-lvinit-black">Live entertainment.</span>{" "}
            It isn&rsquo;t confined to one spot on the property, and staff
            worried it could affect existing homes to the east and future
            homes to the west.
          </li>
          <li>
            <span className="text-lvinit-black">Setback.</span> Staff saw
            nothing about the site that required cutting the rear setback to
            20 feet. The applicant argued that side faces conservation land,
            not homes.
          </li>
          <li>
            <span className="text-lvinit-black">Wastewater.</span> A future
            wastewater treatment plant is drawn in the site&rsquo;s southeast
            corner near existing homes. It isn&rsquo;t part of this approval
            and would need its own permit.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The local Red Rock Citizens Advisory Council went the other way. It
          recommended approval, with a limit on outdoor live music after 10
          p.m. and a request for alternatives to asphalt paving. Whether
          commissioners attached those limits is one of the things the
          official record will show.
        </p>
      </StorySection>

      <StorySection muted heading="How the old ranch got here">
        <p className="text-body-lg text-lvinit-warmgray">
          Bonnie Springs has a long paper trail. According to the staff
          report, a District Court ruled in 1991 that the owner had the right
          to build a motel on the property, and through the 1990s the county
          approved the petting zoo, the Western theme town, a movie set and a
          miniature railroad. KLAS notes the site is surrounded by state and
          federal land.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          After Laub&rsquo;s group bought it, the plan shifted to homes. In
          December 2023 the county approved an 18-lot single-family map on 64
          acres, with two of those lots, 17.86 acres together, held for a
          future hotel. That&rsquo;s the piece approved this week, along with
          a surface parking lot on part of a Bureau of Land Management parcel.
          KLAS describes the overall plan as the hotel plus 16 large homes.
          Access is through Bonnie Springs Road and Bonnie Springs Circle,
          which are private streets.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The project still has critics. KLAS reports that groups like Save
          Red Rock object to a large pond on the property. Laub says it&rsquo;s
          a dip pond the Nevada Division of Forestry asked for so firefighting
          helicopters can refill. We haven&rsquo;t confirmed its size, so
          we&rsquo;re not repeating a number.
        </p>
      </StorySection>

      <StorySection heading="What it means if you live here">
        <p className="text-body-lg text-lvinit-warmgray">
          SR-159 is one of the drives locals take visitors on, and the stretch
          past Bonnie Springs is about as close to open desert as you get this
          near the valley. A resort with an events center and hundreds of
          parking spaces is a real change for that corridor, even at two
          stories. It also gives the west side something it doesn&rsquo;t
          really have: a small resort in the canyon rather than on the Strip
          or in Summerlin.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The corridor is changing in other ways too. The{" "}
          <Link href="/guides/red-rock-legacy-trail-summerlin-las-vegas" className={linkCls}>
            Red Rock Legacy Trail
          </Link>{" "}
          is planned in phases along this road, with one segment ending at
          Bonnie Springs Road and another continuing to Blue Diamond. Closer
          in, the{" "}
          <Link href="/guides/blue-diamond-wash-trail-southwest-las-vegas" className={linkCls}>
            Blue Diamond Wash trail
          </Link>{" "}
          is another trail project taking shape in the southwest valley.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you&rsquo;re weighing where to live on this side of town, our
          guides to{" "}
          <Link href="/neighborhoods/southwest-las-vegas" className={linkCls}>
            Southwest Las Vegas
          </Link>{" "}
          and{" "}
          <Link href="/neighborhoods/summerlin" className={linkCls}>
            Summerlin
          </Link>{" "}
          cover the neighborhoods closest to Red Rock.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          One practical note: the old ranch is private property and the
          streets into it are private. If you want to see the setting, the
          SR-159 drive and the Red Rock Canyon area around it are public.
          The site itself isn&rsquo;t.
        </p>
      </StorySection>

      <StorySection muted heading="What we don't know yet">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The official vote and
            conditions.</span> The county hasn&rsquo;t posted its action on
            the item yet.
          </li>
          <li>
            <span className="text-lvinit-black">When construction
            starts.</span> The 2029 opening is the developer&rsquo;s hope.
            Staff&rsquo;s draft conditions, written in case of approval, gave
            the project two years to get started or apply for an extension.
          </li>
          <li>
            <span className="text-lvinit-black">Who runs it.</span> No brand
            or operator has been named.
          </li>
          <li>
            <span className="text-lvinit-black">Public access.</span> Whether
            the restaurant, spa or wine pavilion will be open to non-guests.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          LVINIT hasn&rsquo;t photographed the site yet, so there are no
          photos here rather than borrowed renderings. We&rsquo;ll add our
          own when we do.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County</span>, staff
            report for UC-26-0725 (Reserve at Red Rock Canyon, LLC et al.),
            Dec. 16, 2026 zoning agenda.{" "}
            <a href={SRC.staff} className={extCls} target="_blank" rel="noopener noreferrer">
              clark.legistar.com
            </a>
            ; item record,{" "}
            <a href={SRC.file} className={extCls} target="_blank" rel="noopener noreferrer">
              clark.legistar.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">KLAS / 8 News Now</span>, John
            Langeler, &ldquo;Clark County approves boutique hotel at former
            Bonnie Springs Ranch,&rdquo; Dec. 16, 2026.{" "}
            <a href={SRC.klas} className={extCls} target="_blank" rel="noopener noreferrer">
              8newsnow.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
