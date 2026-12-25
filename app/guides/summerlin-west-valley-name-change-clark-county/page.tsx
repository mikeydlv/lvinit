import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEIGHBORHOODS: the proposal to rename Clark County's unincorporated Town of
// Summerlin to "West Valley". Built by the LVINIT Daily Publisher (2026-12-25)
// from Local Radar primary assignment LR-SUMMERLIN-TOWN-WEST-VALLEY-RENAME.
//
// FACT DISCIPLINE (all read 2026-12-25):
// - PRIMARY: Clark County agenda item and draft ordinance ORD-26-900937 (Dec
//   16, 2026 zoning agenda, item 57): the six listed changes, ~7,100 acres,
//   Charleston to Warm Springs, 1996 history, five prior amendments, Jan 6
//   hearing recommendation, effective the fifteenth day after passage.
// - PRIMARY: Clark County planning page ("Summerlin South is an unincorporated
//   Town administered by Clark County").
// - PRIMARY: Clark County 2026 Population Estimates by place (36,359).
// - News 3 (Dec 23): what would not change; the Hualapai mismatch; Becker and
//   resident opposition; Jan 6 hearing.
// - KLAS via Yahoo (Dec 19 UTC): Howard Hughes statement; Summerlin Council
//   and Summerlin South HOA stay separate; Jan 6 hearing.
// NAMING: the item says "Town of Summerlin"; the county planning page and
//   News 3 say "Summerlin South". The page explains both.
// OMITTED / NOT CLAIMED: streetlight fee amount; hearing time; how
//   commissioners will vote; any effect on home values; the current expiration
//   date; what the affordable housing obligation was. The trademark motive
//   appears only inside Becker's attributed quote. LVINIT takes no side.
// IMAGERY: hero is first-party LVINIT drone photography of Mesa Ridge Park at
//   Summerlin's southern end (south of Charleston). Previously inline only on
//   /neighborhoods/summerlin, so hero-eligible. Not in the Media Image Library
//   index, so there is no usage record to update.
// REFRESH after the Jan 6, 2027 hearing.
// ---------------------------------------------------------------------------

const HERO = "/images/features/summerlin-mesa-ridge-park-drone.webp";
const HERO_ALT =
  "Aerial view east over Mesa Ridge Park at the southern end of Summerlin, with palms, a playground and tile-roofed homes in front and the Las Vegas Strip on the horizon.";

const PATH = "/guides/summerlin-west-valley-name-change-clark-county";
const TITLE =
  "Is Summerlin Being Renamed “West Valley”? What the County Proposal Would Actually Change";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  item: "https://clark.legistar1.com/clark/attachments/b4d5d9c3-bc15-402c-bd25-259c298d6457.pdf",
  agenda:
    "https://clark.legistar.com/MeetingDetail.aspx?LEGID=3044&GID=758&G=7F62DBDE-FA05-4B1F-A47E-705D1A1B69D7",
  calendar: "https://clark.legistar.com/Calendar.aspx",
  planning:
    "https://www.clarkcountynv.gov/government/departments/comprehensive_planning_department/divisions/advanced_planning_division/summerlin_south.php",
  pop: "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:5a79c8cf-a085-454a-bc9d-d8e9279b41c9/original/as/2026_Population-by-Place.pdf",
  news3:
    "https://news3lv.com/news/local/proposal-to-rename-summerlin-south-to-west-valley-draws-concerns-from-residents",
  klas: "https://www.yahoo.com/news/articles/summerlin-asks-change-name-clark-005317863.html",
};

const meta: StoryMeta = {
  title: "Is Summerlin Being Renamed West Valley? | LVINIT",
  headline: TITLE,
  description:
    "Clark County will hear a proposal Jan. 6 to rename the Town of Summerlin to West Valley. The community keeps its name. What would change, what wouldn't, and what else is in the deal.",
  path: PATH,
  image: HERO,
  imageWidth: 1905,
  imageHeight: 867,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Summerlin and West Valley", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function SummerlinWestValleyPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Neighborhoods",
        headline: TITLE,
        subheadline:
          "No, the Summerlin you know keeps its name. The proposal covers a county government label for the area south of Charleston. The hearing is January 6.",
        image: HERO,
        imageAlt: HERO_ALT,
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on Summerlin and how it fits together.",
        stories: [
          {
            name: "Summerlin Neighborhood Guide",
            href: "/neighborhoods/summerlin",
            category: "Neighborhoods",
            dek: "Villages, boundaries, Downtown Summerlin and what's being built.",
          },
          {
            name: "Summit House Condo Towers",
            href: "/guides/summit-house-downtown-summerlin-condo-towers",
            category: "Local Feature",
            dek: "The two 21-story towers the county approved on December 16.",
          },
          {
            name: "Summerlin vs. Henderson",
            href: "/guides/summerlin-vs-henderson",
            category: "Comparisons",
            dek: "How the two big master-planned sides of the valley compare.",
          },
        ],
      }}
      ctas={{
        heading: "Trying to make sense of Summerlin?",
        body:
          "City side, county side, villages, HOAs: it gets confusing fast. If you're looking at a specific address, ask me and I'll help you sort out what applies to it.",
      }}
    >
      <StoryLede
        kicker="Neighborhoods"
        lead="Summerlin isn't becoming West Valley. The master-planned community would keep its name. What could change is the name of the county town that covers its southern side, a government label most people never use. Clark County introduced the proposal on December 16 and a public hearing is set for January 6, 2027. Nothing has been approved."
      />

      <StorySection heading="There are two Summerlins">
        <p className={pCls}>
          One is the community: the villages, parks and Downtown Summerlin,
          developed by Howard Hughes. Charleston Boulevard cuts through it.
          North of Charleston is the City of Las Vegas. South of it is
          unincorporated Clark County.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The other is a town that exists on county paperwork. Clark County
          set it up in March 1996, a month after approving its development
          agreement with Howard Hughes. It works like Paradise, the
          unincorporated town that includes most of the Strip. People there
          say they&rsquo;re in Las Vegas, and the county still calls it
          Paradise.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The two don&rsquo;t line up. News 3 reports that some neighborhoods
          east of Hualapai Way are in the county town but not in the master
          plan. And the part of the master plan north of Charleston is in the
          city, so it isn&rsquo;t in the county town.
        </p>
        <p className={`mt-5 ${pCls}`}>
          You&rsquo;ll see two names for the county version. The proposal says
          &ldquo;Town of Summerlin.&rdquo; The county&rsquo;s planning page and
          News 3 say &ldquo;Summerlin South.&rdquo; The county estimates about 36,400
          people lived in Summerlin South in 2026. Our{" "}
          <Link href="/neighborhoods/summerlin" className={linkCls}>
            Summerlin neighborhood guide
          </Link>{" "}
          goes deeper on where the lines fall.
        </p>
      </StorySection>

      <StorySection muted heading="What would change, and what wouldn't">
        <p className={pCls}>
          If commissioners approve it, West Valley could start showing up on
          county documents. News 3, citing the proposal documents, reports
          that these would stay the same:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>Mailing addresses</li>
          <li>Homeowners associations</li>
          <li>Property boundaries</li>
          <li>Property taxes</li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          Howard Hughes also told KLAS that the county town would remain
          separate from the Summerlin Council and the Summerlin South
          Homeowners Association. If you live north of Charleston,
          you&rsquo;re in the city, so the county town&rsquo;s name
          doesn&rsquo;t apply to you either way.
        </p>
      </StorySection>

      <StorySection heading="Why Howard Hughes wants it, and who's against it">
        <p className={pCls}>
          A company spokesperson told KLAS the new name &ldquo;better reflects
          the wider area the town serves (including areas beyond the Summerlin
          boundary)&rdquo; and helps separate the county government from the
          master-planned community.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Commissioner April Becker opposes it. &ldquo;Taking away the name now
          to protect a trademark feels like punishing the community for the
          success it built,&rdquo; she said in a statement to News 3. That is
          her description of the motive. The company&rsquo;s stated reason is
          the boundary mismatch.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Residents News 3 spoke with want to keep the name too. One, who has
          lived there since 2000, said a new name would confuse people more,
          not less.
        </p>
      </StorySection>

      <StorySection muted heading="What else is in the deal">
        <p className={pCls}>
          The name is one line in a bigger document: the sixth amendment to the
          county&rsquo;s 1996 agreement with Howard Hughes. It covers about
          7,100 acres, generally between Charleston and Warm Springs Road, east
          of the Red Rock conservation area. According to the county&rsquo;s
          summary, it would also:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>
            <span className="text-lvinit-black">Extend the agreement</span> to
            November 16, 2043.
          </li>
          <li>
            <span className="text-lvinit-black">
              Send every project to the Summerlin Design Review Committee
            </span>{" "}
            before land use applications and building permits are submitted.
          </li>
          <li>
            <span className="text-lvinit-black">
              Clarify that projects no longer go through
            </span>{" "}
            the county&rsquo;s &ldquo;Major Projects&rdquo; review.
          </li>
          <li>
            <span className="text-lvinit-black">
              Charge Howard Hughes an annual fee
            </span>{" "}
            for the county to install, remove and replace non-standard
            streetlight poles.
          </li>
          <li>
            <span className="text-lvinit-black">
              Verify that Howard Hughes has met
            </span>{" "}
            its affordable housing obligation under the agreement.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          If you care about what gets built out here, those lines matter more
          day to day than the name. They set how projects get reviewed on the
          county side, where commissioners just approved the{" "}
          <Link
            href="/guides/summit-house-downtown-summerlin-condo-towers"
            className={linkCls}
          >
            Summit House condo towers
          </Link>
          , and for how long.
        </p>
      </StorySection>

      <StorySection heading="If you want to weigh in">
        <p className={pCls}>
          The public hearing is set for January 6, 2027. The agenda
          wasn&rsquo;t on the county&rsquo;s{" "}
          <a href={SRC.calendar} className={extCls} target="_blank" rel="noopener noreferrer">
            meeting calendar
          </a>{" "}
          when we checked on December 25, so look there for the time and how to
          comment before you go. The item to look for is ORD-26-900937.
        </p>
        <p className={`mt-5 ${pCls}`}>
          If the ordinance passes, it would take effect on the fifteenth day
          after the vote.
        </p>
      </StorySection>

      <StorySection muted heading="What we don't know yet">
        <ul className={listCls}>
          <li>
            <span className="text-lvinit-black">The full amendment.</span> The
            county item we read has a summary and the draft ordinance, not the
            amendment&rsquo;s complete text.
          </li>
          <li>
            <span className="text-lvinit-black">The streetlight fee.</span> The
            summary doesn&rsquo;t give a dollar amount.
          </li>
          <li>
            <span className="text-lvinit-black">The outcome.</span> Becker is
            the only commissioner whose position we found. We&rsquo;ll update
            this page after the hearing.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          In the meantime, if you&rsquo;re house hunting, the side of
          Charleston an address sits on tells you more than what the county
          calls the town. If you&rsquo;re still getting your bearings, start
          with{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County</span>, agenda item
            and draft ordinance ORD-26-900937.{" "}
            <a href={SRC.item} className={extCls} target="_blank" rel="noopener noreferrer">
              Read the item (PDF)
            </a>
            ; December 16, 2026 zoning agenda, item 57,{" "}
            <a href={SRC.agenda} className={extCls} target="_blank" rel="noopener noreferrer">
              clark.legistar.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Summerlin
            South planning page.{" "}
            <a href={SRC.planning} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
            ; 2026 population estimates by place (36,359 for Summerlin South),{" "}
            <a href={SRC.pop} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 / KSNV</span>,
            December 23, 2026.{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              news3lv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">KLAS / 8 News Now</span>, via
            Yahoo, December 2026.{" "}
            <a href={SRC.klas} className={extCls} target="_blank" rel="noopener noreferrer">
              yahoo.com
            </a>
          </li>
        </ul>
        <p className="mt-5 text-body text-lvinit-warmgray">
          The photo at the top is LVINIT&rsquo;s own drone view east from Mesa
          Ridge Park, at Summerlin&rsquo;s southern end.
        </p>
      </StorySection>
    </StoryPage>
  );
}
