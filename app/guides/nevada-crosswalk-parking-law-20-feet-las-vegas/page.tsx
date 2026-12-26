import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import {
  StoryPage,
  StoryLede,
  StorySection,
  StoryGallery,
} from "@/components/story";

// ---------------------------------------------------------------------------
// NEIGHBORHOODS & LIVING: Nevada's 20-foot crosswalk parking rule (SB 320),
// citations allowed from Jan 1, 2027. Built by the LVINIT Daily Publisher
// (2026-12-26) from Local Radar primary assignment
// LR-NV-CROSSWALK-PARKING-20-FEET-JAN-2027.
//
// FACT DISCIPLINE (all read 2026-12-26):
// - PRIMARY: SB 320 as enrolled. 20 ft of a marked or unmarked crosswalk;
//   warnings only, and only where posted, Oct 1, 2025-Dec 31, 2026; both limits
//   end Jan 1, 2027; local governments may post a GREATER distance.
// - PRIMARY: NRS 484B.450 (other distances), 484A.065 (crosswalk), 484A.095
//   (highway), 484A.900 + 484A.7043 (civil infraction, max $500 plus
//   assessments), 484A.704 (90 days to respond), 484B.370 (active school zone:
//   up to an equal extra penalty, max $250).
// - PRIMARY: City of Las Vegas crosswalk and parking fact sheets, Jan 2024.
// - PRIMARY: Senate Growth and Infrastructure minutes, Mar 19, 2025.
// - News 3 (Dec 9): city's own $50 ticket. Attributed.
// OMITTED / NOT CLAIMED: the amount of a state ticket (not found); the city's
//   $70/$90 late amounts (law-firm source only, blocked today); any Metro,
//   Henderson or North Las Vegas enforcement plan (none found). The "focus near
//   schools" plan seen in search results is RENO's, not Las Vegas's. News 3's
//   "nearly two years" of warnings; the bill gives 15 months.
// IMAGERY: photoless hero with an editorial cover. One inline first-party photo
//   (Main St corner, Arts District), a contextual reuse. The diagram is a
//   schematic drawn from the statute's definition. No library images used.
// REFRESH: if a ticket amount or a local enforcement plan is published.
// ---------------------------------------------------------------------------

const PATH = "/guides/nevada-crosswalk-parking-law-20-feet-las-vegas";
const TITLE =
  "Parking Near a Crosswalk in Las Vegas: The 20-Foot Rule Gets Real Tickets January 1";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  bill: "https://www.leg.state.nv.us/Session/83rd2025/Bills/SB/SB320_EN.pdf",
  nrsB: "https://www.leg.state.nv.us/NRS/NRS-484B.html",
  nrsA: "https://www.leg.state.nv.us/NRS/NRS-484A.html",
  crosswalks:
    "https://files.lasvegasnevada.gov/public-works/Traffic%20Engineering/Crosswalks.pdf",
  parking:
    "https://files.lasvegasnevada.gov/public-works/Traffic%20Engineering/Parking%20Restrictions.pdf",
  minutes:
    "https://archive.leg.state.nv.us/Session/83rd2025/Minutes/Senate/GRI/Final/540.pdf",
  news3:
    "https://news3lv.com/features/breaking-down-the-law/nevada-ends-crosswalk-parking-grace-period-jan-1-citations-allowed-statewide",
};

const meta: StoryMeta = {
  title: "Nevada Crosswalk Parking Law: 20-Foot Rule in Las Vegas | LVINIT",
  headline: TITLE,
  description:
    "From Jan. 1, 2027, police in Nevada can ticket you for parking within 20 feet of any crosswalk, even one with no paint or sign. What counts, how far 20 feet is, and what a ticket could cost.",
  path: PATH,
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Crosswalk parking rule", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

/** Schematic of an unpainted corner. Curb distances are drawn at 8 units = 1 ft. */
function CornerDiagram() {
  return (
    <figure className="mt-8">
      <svg
        viewBox="0 0 680 420"
        role="img"
        aria-labelledby="corner-title corner-desc"
        className="h-auto w-full border border-lvinit-lightgray bg-lvinit-white"
      >
        <title id="corner-title">
          Where the 20 feet starts at a corner with no painted crosswalk
        </title>
        <desc id="corner-desc">
          Overhead diagram of a street corner. The side-street sidewalk continues
          across the main street as an unpainted crosswalk. The 20 feet of curb
          before it, on both sides of the street, is marked as no parking. A car
          is parked legally beyond that.
        </desc>
        <rect width="680" height="420" fill="#F4F3F0" />
        {/* Sidewalks */}
        <g fill="#D3CFC7">
          <rect x="0" y="80" width="440" height="40" />
          <rect x="0" y="300" width="440" height="40" />
          <rect x="400" y="0" width="40" height="120" />
          <rect x="400" y="300" width="40" height="120" />
        </g>
        {/* Streets */}
        <g fill="#8B877F">
          <rect x="0" y="120" width="680" height="180" />
          <rect x="440" y="0" width="240" height="420" />
        </g>
        {/* Unpainted crosswalk */}
        <rect
          x="400"
          y="120"
          width="40"
          height="180"
          fill="#FFFFFF"
          fillOpacity="0.25"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeDasharray="10 8"
        />
        {/* No-parking curb, 20 ft */}
        <g fill="#B4362D">
          <rect x="240" y="120" width="160" height="52" fillOpacity="0.85" />
          <rect x="240" y="248" width="160" height="52" fillOpacity="0.85" />
        </g>
        {/* Legally parked car, about 15 ft */}
        <rect x="104" y="127" width="120" height="40" rx="10" fill="#2B6CB0" />
        <g
          fontFamily="var(--font-inter), system-ui, sans-serif"
          fontSize="22"
          fontWeight="600"
        >
          <g fill="#FFFFFF" textAnchor="middle">
            <text x="320" y="154">20 feet</text>
            <text x="320" y="282">20 feet</text>
            <text x="164" y="155">OK</text>
          </g>
          <g fill="#FFFFFF">
            <text x="456" y="204">Still a crosswalk,</text>
            <text x="456" y="232">even unpainted</text>
          </g>
          <g fill="#111111">
            <text x="16" y="108">Sidewalk</text>
            <text x="16" y="328">Sidewalk</text>
          </g>
        </g>
      </svg>
      <figcaption className="mt-3 text-caption text-lvinit-warmgray">
        LVINIT diagram, simplified. Picture the sidewalk continuing across the
        street. Your 20 feet starts at the edge of that path.
      </figcaption>
    </figure>
  );
}

export default function CrosswalkParkingPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Neighborhoods & Living",
        headline: TITLE,
        subheadline:
          "It covers corners with no paint and no sign, which means it could cover the one by your house.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More local rules and changes worth knowing about.",
        stories: [
          {
            name: "The nonfunctional grass ban",
            href: "/guides/las-vegas-nonfunctional-grass-ban-2027-fines-2028",
            category: "Local Rules",
            dek: "Another rule with a 2027 date on it, and who it applies to.",
          },
          {
            name: "Las Vegas bus fares in 2027",
            href: "/guides/las-vegas-bus-fares-august-2027-rtc-deuce-prices",
            category: "Getting Around",
            dek: "What RTC and Deuce rides will cost starting in August.",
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
        heading: "New to the valley?",
        body: "If you're figuring out how things work here, or which part of town fits you, ask me.",
      }}
    >
      <StoryLede
        kicker="Neighborhoods & Living"
        lead="If you park on the street near a corner, leave more room. Starting Friday, Jan. 1, police anywhere in Nevada can write you a ticket for parking within 20 feet of a crosswalk. There doesn't have to be a sign, and there doesn't have to be any paint on the road."
      />

      <StorySection heading="What changes January 1">
        <p className={pCls}>
          The 20-foot distance isn&rsquo;t new. Nevada already banned parking
          that close to a crosswalk. A 2025 law, Senate Bill 320, spelled out
          that unmarked crosswalks count too, and that part has been in effect
          since Oct. 1, 2025.
        </p>
        <p className={`mt-5 ${pCls}`}>
          But the law came with a 15-month warm-up. Through Dec. 31, 2026,
          officers can only give a warning under the state rule, and only where
          a sign or marking tells you the distance. On Jan. 1, both of those
          limits go away.
        </p>
        <p className={`mt-5 ${pCls}`}>
          One exception to the grace period: the City of Las Vegas has its own
          parking ordinance, and News 3 reports the city kept writing $50 tickets
          under it the whole time.
        </p>
      </StorySection>

      <StorySection muted heading="Yes, a corner with no paint counts">
        <p className={pCls}>
          This is the part that will catch people. Under Nevada law, a crosswalk
          is also the part of an intersection where the sidewalks would connect
          if they kept going across the street. The City of Las Vegas puts it
          plainly: a legal crosswalk exists at all public street intersections,
          marked or unmarked.
        </p>
        <p className={`mt-5 ${pCls}`}>
          And you&rsquo;ll see plenty of the unmarked kind, because the city says
          it generally doesn&rsquo;t paint crosswalks on local residential
          streets.
        </p>
        <CornerDiagram />
        <p className={`mt-8 ${pCls}`}>
          The middle of a block is different. A crosswalk only exists there if
          it&rsquo;s marked.
        </p>
      </StorySection>

      <StorySection heading="How far is 20 feet?">
        <p className={pCls}>
          About one parking space. That&rsquo;s the comparison the city&rsquo;s
          public works director used when the bill was heard in Carson City. So
          if a whole car could fit between yours and the crosswalk, you&rsquo;re
          in good shape. If it would be tight, move back.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The law doesn&rsquo;t say it only applies to one side of the crosswalk,
          so leave the same gap whether you&rsquo;re parked before it or just
          past it. It also covers stopping and standing, not only parking.
          Waiting at the curb with the engine running isn&rsquo;t a loophole.
        </p>
        <p className={`mt-5 ${pCls}`}>
          If a sign gives a longer distance, follow the sign. Cities and the
          county are allowed to require more than 20 feet where they post it.
        </p>
      </StorySection>

      <StoryGallery
        images={[
          {
            src: "/images/features/downtown-arts-district-main-street-shops.webp",
            alt: "A Main Street corner in the Las Vegas Arts District, with a short stretch of red curb between the corner and a row of parked cars.",
            caption:
              "Main Street in the Arts District. Some corners have red curb to help you. Most neighborhood corners won't.",
          },
        ]}
      />

      <StorySection muted heading="What a ticket could cost">
        <p className={pCls}>
          We couldn&rsquo;t find a set dollar amount for the state ticket. What
          the law does give is a ceiling: it&rsquo;s a civil infraction, with a
          penalty of up to $500 plus court assessments. That&rsquo;s the maximum,
          not what you should expect to see on a typical ticket.
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>
            <span className="text-lvinit-black">City of Las Vegas tickets:</span>{" "}
            $50 under the city&rsquo;s own ordinance, according to News 3. That
            figure is for the city only, not the whole valley.
          </li>
          <li>
            <span className="text-lvinit-black">School zones:</span> If the zone
            is active at the time, the court can add a second penalty as large as
            the first, up to $250. Keep that in mind at drop-off and pickup.
          </li>
          <li>
            <span className="text-lvinit-black">If you get a state citation:</span>{" "}
            You have 90 calendar days to pay it or ask for a hearing.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Other distances to know">
        <p className={`mb-5 ${pCls}`}>
          Clearing the crosswalk doesn&rsquo;t mean the spot is legal. State law
          also says no parking:
        </p>
        <ul className={listCls}>
          <li>Within 15 feet of a fire hydrant, where parallel parking is allowed</li>
          <li>Within 5 feet of a driveway</li>
          <li>
            Within 30 feet of a traffic signal at the side of the road, on the
            approach to it
          </li>
          <li>On a sidewalk or in an intersection</li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          Inside Las Vegas city limits, there&rsquo;s also a rule against parking
          within 15 feet of an intersection.
        </p>
      </StorySection>

      <StorySection muted heading="Where you’ll notice it">
        <p className={pCls}>
          On older streets and in neighborhoods where people park along the curb,
          the space closest to the corner is the one to stop using. That includes
          the spot in front of your own house if you live on a corner and the
          street is public.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Parking is already tight in the{" "}
          <Link
            href="/neighborhoods/downtown-arts-district"
            className={linkCls}
          >
            Arts District
          </Link>
          . A resident told lawmakers in 2025 they supported the safety goal but
          worried about losing curb spaces that local businesses depend on. The
          city&rsquo;s public works director expected very little effect on
          parking.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Live behind a gate? Nevada&rsquo;s traffic code is written around roads
          dedicated to a public authority, so private streets may be handled
          differently. We haven&rsquo;t confirmed how this applies to them. Your
          HOA can have its own parking rules either way, and that&rsquo;s one of{" "}
          <Link
            href="/guides/hoa-fees-las-vegas-what-to-check"
            className={linkCls}
          >
            the things to check before you buy into one
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="Why the state did this">
        <p className={pCls}>
          A car parked right up against a crosswalk hides the person about to
          step off the curb. Drivers can&rsquo;t see them, and they can&rsquo;t
          see the cars coming.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Clark County had 95 pedestrian deaths in 2024, according to testimony
          for the bill that cited UNLV research. The city&rsquo;s public works
          director told the same committee that nearly 40 percent of traffic
          deaths in Las Vegas involve pedestrians. Next to that, walking an extra
          car length is a pretty small ask.
        </p>
      </StorySection>

      <StorySection muted heading="What we don’t know yet">
        <p className={pCls}>
          We didn&rsquo;t find any announcement from Metro, Henderson or North
          Las Vegas about how strictly they&rsquo;ll enforce this, or whether
          they&rsquo;ll start with warnings. Don&rsquo;t count on one.
        </p>
        <p className={`mt-5 ${pCls}`}>
          If cars regularly block a corner near you inside Las Vegas city limits,
          you can report it to the city&rsquo;s Parking Services at{" "}
          <a href="tel:+17022294700" className={extCls}>
            (702) 229-4700
          </a>
          .
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Nevada Legislature</span>,{" "}
            <a href={SRC.bill} className={extCls} target="_blank" rel="noopener noreferrer">
              Senate Bill 320 as enrolled
            </a>
            ,{" "}
            <a href={SRC.nrsB} className={extCls} target="_blank" rel="noopener noreferrer">
              NRS 484B
            </a>{" "}
            (450 and 370),{" "}
            <a href={SRC.nrsA} className={extCls} target="_blank" rel="noopener noreferrer">
              NRS 484A
            </a>{" "}
            (065, 095, 704, 7043 and 900), and{" "}
            <a href={SRC.minutes} className={extCls} target="_blank" rel="noopener noreferrer">
              Senate committee minutes, March 19, 2025
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>, fact
            sheets on{" "}
            <a href={SRC.crosswalks} className={extCls} target="_blank" rel="noopener noreferrer">
              crosswalks
            </a>{" "}
            and{" "}
            <a href={SRC.parking} className={extCls} target="_blank" rel="noopener noreferrer">
              parking restrictions
            </a>
            , January 2024
          </li>
          <li>
            <span className="text-lvinit-black">News 3 Las Vegas</span>, Dec. 9,
            2026.{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              news3lv.com
            </a>
          </li>
        </ul>
        <p className="mt-6 text-body text-lvinit-warmgray">
          This is general information, not legal advice. If you&rsquo;re fighting
          a ticket, read the citation and talk to the court listed on it.
        </p>
      </StorySection>
    </StoryPage>
  );
}
