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
// GROWTH & DEVELOPMENT: Summit House, two 21-story condominium towers approved
// for the Downtown Summerlin area. Built by the LVINIT Daily Publisher
// (2026-12-20) from Local Radar primary assignment LR-SUMMIT-HOUSE-SUMMERLIN.
//
// FACT DISCIPLINE (2026-12-20):
// - County staff report UC-26-0695 (PRIMARY; Dec 16 BCC zoning item 11) was
//   read and verified by Local Radar on 2026-12-19. Clark County Legistar
//   returned 403 to this run, so the plan numbers below are the ones Local
//   Radar recorded from that report: applicant Howard Hughes Properties, Inc.;
//   9.86 acres, C-2 and R-5 in the P-C overlay, Summerlin South; east of
//   Pavilion Center Dr, north of La Madre Mountain Dr, west of Spruce Goose
//   St; 260 units; 21 stories; 290 ft where 240 ft is allowed; retaining walls
//   up to 12 ft where 4 ft is allowed; 2 buildings joined by a skybridge;
//   3 podium levels + 2 basement parking levels; 2-, 3-, 4- and 6-bedroom
//   units plus penthouses, about 2,170 to 11,530 sq ft; 784 parking spaces
//   where 378 are required; pools, spa, cabanas along Spruce Goose St;
//   courtyards, clubhouse, fitness center; staff recommended APPROVAL citing
//   the 215-ft Red Rock Resort hotel and a site grade 20+ ft lower, and
//   Policy SS-1.2 (Downtown Summerlin as a walkable regional center); FAA
//   notice required (over 200 ft); RTC bus turnout to move north.
//   Companion items TM-26-500148 (tentative map, 260 condo units) and
//   VS-26-0697 (Pavilion Center Dr right-of-way vacation).
// - Independent corroboration this run: a secondary report (Construction
//   Review Online, via search) also gives two 21-story towers, 260 units, a
//   290-ft height where 240 ft was allowed, a skybridge and a 5-2 vote.
// - News 3 / KSNV, Dec 16, 2026 (read this run): commission approved 5-2 on
//   Wednesday; Howard Hughes Holdings; two towers, 260 units; Commissioner
//   Justin Jones quote. Approval attributed to News 3 because the county's
//   action summary was not posted as of Local Radar's Dec 19 check.
// OMITTED: which commissioners voted no; added conditions; prices, sales
//   launch, construction start/finish; the Discovery Land Co. partnership
//   (secondary sources only); total square footage (secondary reports and the
//   staff report differ); the staff report's 4.4 du/ac density figure;
//   skybridge floor and contents (not in the county record read); FAA status;
//   any "tallest" claim.
// IMAGERY: no first-party photo of the site exists and none was added the
//   morning of the run. Hero is a first-party Downtown Summerlin drone still
//   (Aug 19, 2026) showing Red Rock Resort's tower, the height reference staff
//   used. Inline: Downtown Summerlin lawn aerial. Both are captioned as
//   context, not the site. No renderings used.
// ---------------------------------------------------------------------------

const HERO =
  "/images/editorial/downtown-summerlin-retail-lawn-hotel-tower-aerial.jpg";
const HERO_ALT =
  "Aerial view of Downtown Summerlin's lawns, retail buildings and parking, with the Red Rock Resort hotel tower and desert mountains behind.";
const LAWN =
  "/images/editorial/downtown-summerlin-park-lawn-mountains-aerial.jpg";
const LAWN_ALT =
  "Aerial view of a green park lawn and tree-lined parking at Downtown Summerlin with desert mountains in the distance.";

const PATH = "/guides/summit-house-downtown-summerlin-condo-towers";
const TITLE =
  "Summit House: What We Know About the Two 21-Story Condo Towers Approved for Downtown Summerlin";
const SRC = {
  staff:
    "https://clark.legistar.com/View.ashx?M=F&ID=16197672&GUID=3144181B-62DB-499E-B7D5-1F9D491F3A23",
  map: "https://clark.legistar.com/View.ashx?M=F&ID=16197674&GUID=E18270E3-F75C-4592-92E4-FFA1AF469280",
  file: "https://clark.legistar.com/LegislationDetail.aspx?ID=8344679&GUID=699B12E4-C77A-4C4D-A8E9-5D66670A645F",
  news3:
    "https://news3lv.com/news/local/commission-approves-luxury-condos-while-clark-county-pursues-affordable-housing-options",
};
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const meta: StoryMeta = {
  title: "Summit House Summerlin: 21-Story Condo Towers Approved | LVINIT",
  headline: TITLE,
  description:
    "Clark County approved Summit House, two 21-story Howard Hughes condo towers with 260 units near Downtown Summerlin. Height, unit sizes, where it goes, and what's still unknown.",
  path: PATH,
  image: HERO,
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Summit House condo towers", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const numbers = [
  { label: "Towers", value: "2, joined by a skybridge" },
  { label: "Stories", value: "21" },
  { label: "Condo units", value: "260" },
  { label: "Height", value: "290 ft (240 ft normally allowed)" },
  { label: "Site", value: "9.86 acres" },
  { label: "Parking", value: "784 spaces (378 required)" },
];

export default function SummitHousePage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "Howard Hughes wants to put two 290-foot condo towers next to Downtown Summerlin. Clark County commissioners approved them 5-2 on Dec. 16, News 3 reports. Here's what the county's plans show, and what nobody has said yet.",
        image: HERO,
        imageAlt: HERO_ALT,
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on Summerlin and what's being built around it.",
        stories: [
          {
            name: "Summerlin Neighborhood Guide",
            href: "/neighborhoods/summerlin",
            category: "Neighborhoods",
            dek: "Villages, Downtown Summerlin, Summerlin West and what's in the pipeline.",
          },
          {
            name: "Pavilion Center Pool in Summerlin",
            href: "/guides/pavilion-center-pool-olympic-size-aquatics-summerlin",
            category: "Local Feature",
            dek: "The City's outdoor Olympic-size pool, what it costs and when to go.",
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
        heading: "Watching what's going up in Summerlin?",
        body:
          "I keep track of what's getting approved and built around Summerlin. If you're thinking about living out here, ask me what I'm seeing.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Summerlin isn't known for high-rises. Most of it is houses, townhomes and low- to mid-rise apartments. That could change near Downtown Summerlin. On Dec. 16, Clark County commissioners approved Summit House, two 21-story condominium towers with 260 units from Howard Hughes, the company behind Summerlin. News 3 reported the vote as 5-2. Here's what the county's plans show and what's still unknown."
      />

      <StorySection heading="What was approved">
        <p className="text-body-lg text-lvinit-warmgray">
          Summit House was item 11 on the county commission&rsquo;s Dec. 16
          zoning agenda. According to the county staff report, Howard Hughes
          Properties asked for two use permits and a design review. One permit
          raises the allowed building height. The other allows taller
          retaining walls: up to 12 feet where 4 feet is the norm. Companion
          items included a tentative map for 260 condominium units and the
          vacation of a piece of right-of-way along Pavilion Center Drive.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          County staff recommended approval. News 3 reported that the
          commission approved the project 5-2. The county hadn&rsquo;t posted
          its official action as of Dec. 19, so we don&rsquo;t know yet which
          two commissioners voted no or whether any conditions were added.
          We&rsquo;ll update this page when the record posts.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {numbers.map((n) => (
            <div key={n.label} className="border-t-2 border-lvinit-blue pt-4">
              <p className="text-body font-semibold text-lvinit-black">{n.label}</p>
              <p className="mt-1 text-body text-lvinit-warmgray">{n.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-body text-lvinit-warmgray">
          Figures from the Clark County staff report for UC-26-0695.
        </p>
      </StorySection>

      <StorySection muted heading="Where it goes">
        <p className="text-body-lg text-lvinit-warmgray">
          The site is 9.86 acres east of Pavilion Center Drive, north of La
          Madre Mountain Drive and west of Spruce Goose Street, in Summerlin
          South. It sits in unincorporated Clark County, not the City of Las
          Vegas, which is why the county commission made the call. Cars would
          get in from all three of those streets.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The county&rsquo;s planning documents treat it as part of the
          Downtown Summerlin core, and staff measured it against the nearby
          Red Rock Resort tower. Spruce Goose Street is also where Howard
          Hughes has proposed a separate 354-unit apartment building, which
          we track in the{" "}
          <Link href="/neighborhoods/summerlin" className={linkCls}>
            Summerlin neighborhood guide
          </Link>
          . The county also plans to shift an RTC bus turnout on the frontage
          a bit farther north.
        </p>
      </StorySection>

      <StorySection heading="What the towers would look like">
        <p className="text-body-lg text-lvinit-warmgray">
          The staff report describes two towers connected by a skybridge,
          finished in white stucco, stone veneer, and metal and glass
          railings. The condos sit above three podium levels, with two levels
          of parking underground. The plan shows 784 parking spaces, more than
          double the 378 the code requires.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          These are big units. The mix runs from two-bedroom condos of about
          2,170 square feet to six-bedroom units of about 11,530 square feet,
          plus penthouses. That&rsquo;s the size of a large Summerlin house,
          stacked 21 floors up.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Along Spruce Goose Street, the plans show a recreation pool, a lap
          pool, a spa, a grotto pool, cabanas and a comfort station. Staff
          also mentions courtyards, a clubhouse and a fitness center. Nothing
          we read says any of it would be open to the public. Treat these as
          resident amenities.
        </p>
      </StorySection>

      <StoryGallery
        columns={1}
        images={[
          {
            src: LAWN,
            alt: LAWN_ALT,
            label: "Downtown Summerlin",
            caption:
              "Downtown Summerlin's lawn and parking from the air in August 2026. Area context only. This isn't the Summit House site.",
          },
        ]}
      />

      <StorySection muted heading="How tall is 290 feet out here?">
        <p className="text-body-lg text-lvinit-warmgray">
          The rules for this part of Summerlin cap buildings at 240 feet.
          Summit House asked for 290, about 21% more. The county lists 310
          feet when you add a 20-foot screen over rooftop mechanical
          equipment that had already been approved.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          County staff compared it with the Red Rock Resort hotel tower nearby,
          which they put at 215 feet, and noted that the Summit House site
          sits more than 20 feet lower in grade, which takes some of the edge
          off the extra height. Staff tied the plan to the county&rsquo;s
          policy of treating Downtown Summerlin as a walkable regional center,
          which is the planning case for putting this kind of density here.
          Because the towers top 200 feet, the developer has to notify the
          Federal Aviation Administration.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The photo at the top of this page is our own drone shot of Downtown
          Summerlin from August, with Red Rock Resort&rsquo;s tower on the
          right. It shows the area and the height reference staff used. It
          doesn&rsquo;t show the Summit House site.
        </p>
      </StorySection>

      <StorySection heading="What it means if you live in Summerlin">
        <p className="text-body-lg text-lvinit-warmgray">
          For most Summerlin residents, the change is the skyline. Right now
          Red Rock Resort&rsquo;s tower is the landmark you spot from the 215
          and the neighborhoods around Downtown Summerlin. Two towers
          noticeably taller than it would change that view.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s also a new kind of housing for Summerlin: big, high-end
          condos right by Downtown Summerlin&rsquo;s shops and
          restaurants. That fits a pattern. The Downtown Summerlin area keeps adding
          reasons to live close by, from the{" "}
          <Link href="/guides/municipal-gym-downtown-summerlin" className={linkCls}>
            Municipal Gym
          </Link>{" "}
          to the City&rsquo;s new{" "}
          <Link
            href="/guides/pavilion-center-pool-olympic-size-aquatics-summerlin"
            className={linkCls}
          >
            outdoor Olympic-size pool at Pavilion Center
          </Link>
          .
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Don&rsquo;t read it as a housing-supply fix. Commissioner Justin
          Jones, whose district includes the site, called it &ldquo;a very
          high-end opportunity for people in town or whether they&rsquo;re
          coming from other places,&rdquo; News 3 reported. He also said it
          won&rsquo;t solve the valley&rsquo;s broader housing needs.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you&rsquo;re comparing Summerlin with other parts of the valley,
          our{" "}
          <Link href="/guides/summerlin-vs-henderson-vs-southwest-las-vegas" className={linkCls}>
            Summerlin vs. Henderson vs. Southwest Las Vegas
          </Link>{" "}
          guide covers the bigger picture. If you&rsquo;re new to the valley,
          start with{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas
          </Link>
          .
        </p>
      </StorySection>

      <StorySection muted heading="What we don't know yet">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Prices and sales.</span>{" "}
            Nothing we read gives prices or a date sales open.
          </li>
          <li>
            <span className="text-lvinit-black">Timeline.</span> No
            construction start or completion date has been announced.
          </li>
          <li>
            <span className="text-lvinit-black">The official record.</span>{" "}
            The county&rsquo;s action summary, including the no votes and any
            added conditions, hadn&rsquo;t posted as of Dec. 19.
          </li>
          <li>
            <span className="text-lvinit-black">Partners.</span> Some reports
            name a development partner. It isn&rsquo;t in the county record we
            relied on, so we&rsquo;re leaving it out for now.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          LVINIT hasn&rsquo;t photographed the site yet, so there are no
          renderings or borrowed photos here. We&rsquo;ll add our own when we
          do.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County</span>, staff
            report for UC-26-0695 (Howard Hughes Properties, Inc.), Dec. 16,
            2026 commission zoning agenda.{" "}
            <a href={SRC.staff} className={extCls} target="_blank" rel="noopener noreferrer">
              clark.legistar.com
            </a>
            ; tentative map TM-26-500148,{" "}
            <a href={SRC.map} className={extCls} target="_blank" rel="noopener noreferrer">
              clark.legistar.com
            </a>
            ; item record,{" "}
            <a href={SRC.file} className={extCls} target="_blank" rel="noopener noreferrer">
              clark.legistar.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 / KSNV</span>,
            &ldquo;Commission approves luxury condos, while Clark County
            pursues affordable housing options,&rdquo; Dec. 16, 2026.{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              news3lv.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
