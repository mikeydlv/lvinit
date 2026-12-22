import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / CHINATOWN: Pacific Place, the 28-acre resort and
// mixed-use plan at Spring Mountain Rd and I-15. Built by the LVINIT Daily
// Publisher (2026-12-22) from Local Radar primary assignment
// LR-PACIFIC-PLACE-CHINATOWN-GATEWAY-RESORT (forDate 2026-12-22).
//
// FACT DISCIPLINE (all read 2026-12-22):
// - PRIMARY: county staff reports for WS-26-0705 (waivers + design review),
//   ET-25-400110 (sixth extension of ZC-0425-07) and ZC-26-0704 (2.11-acre
//   rezoning), Dec 16, 2026 zoning agenda items 26-28. Every plan number,
//   the extension history, the staff recommendations, the Paradise Town
//   Advisory Board positions and the proposed conditions come from these.
// - APPROVAL: News 3 (Dec 21) says commissioners approved the plans.
//   Casino.org (Dec 20 update) says the sixth extension was granted Dec 16.
//   Legistar still shows no result for items 26-28 as of Dec 22, so the
//   approval is attributed and the conditions are described as staff's
//   proposed ones.
// - FAA: Fox5 (Dec 16) and Casino.org cite a project representative saying
//   the FAA approved 659 ft. Attributed; no determination was read.
// - News 3 calls the 376-room hotel five stories; the staff report says 15.
// OMITTED: vote count; whether the driveway waivers passed as asked; owner
//   and parent-company names, land cost and refinancing (Casino.org only);
//   renderings; any claim that existing businesses are closing.
// IMAGERY: no first-party photo of the site or of Chinatown exists and no
//   morning media was added. Hero is photoless; the card uses a generated
//   editorial cover. No image-library usage applies.
//   node scripts/generate-guide-cover.mjs --slug pacific-place-resort-spring-mountain-road-chinatown-las-vegas \
//     --category "Local Feature" --subject "Pacific Place" \
//     --out pacific-place-chinatown-resort-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/pacific-place-resort-spring-mountain-road-chinatown-las-vegas";
const TITLE =
  "Pacific Place: The 65-Story Resort Planned at Chinatown's I-15 Entrance, and Why It Still Isn't Built";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SRC = {
  design:
    "https://clark.legistar.com/View.ashx?M=F&ID=16197678&GUID=21E22285-9B8A-4B70-9E62-59D28F7B08A9",
  extension:
    "https://clark.legistar.com/View.ashx?M=F&ID=16197601&GUID=895D6B3E-37A6-4A0B-9257-A93A679EB06B",
  rezone:
    "https://clark.legistar.com/View.ashx?M=F&ID=16197603&GUID=CE77D1C2-F1F5-470E-AFD0-6C144948A650",
  news3:
    "https://news3lv.com/news/local/clark-county-plans-approved-for-major-resort-and-mixed-use-project-near-chinatown-las-vegas-strip-spring-mountain-polaris",
  fox5: "https://www.fox5vegas.com/2026/12/17/65-story-resort-proposed-near-las-vegas-chinatown/",
  casino:
    "https://www.casino.org/vitalvegas/pacific-place-casino-project-resurfaces-with-plans-for-71-story-resort/",
  news3Road:
    "https://news3lv.com/news/local/clark-county-approves-57m-spring-mountain-road-upgrades",
};

const meta: StoryMeta = {
  title: "Pacific Place Las Vegas: 65-Story Chinatown Resort Plan | LVINIT",
  headline: TITLE,
  description:
    "Clark County approved plans for Pacific Place, a 65-story resort, hotels, offices and 1,499 homes at Spring Mountain Road and I-15, News 3 reports. What's planned, the traffic concerns, and what has to happen first.",
  path: PATH,
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Pacific Place resort plan", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const areas = [
  {
    label: "Area 1: east side of the site",
    value:
      "The resort and casino: a 65-story, 659-foot hotel with 1,233 rooms, plus a 40-story, 400-foot condo hotel.",
  },
  {
    label: "Area 2: south",
    value: "A 23-story building with shops and condos.",
  },
  {
    label: "Area 3: east side of Polaris",
    value: "A 31-story office building and a 29-story building with shops and condos.",
  },
  {
    label: "Area 4: southwest, across Polaris",
    value: "A separate 15-story hotel with 376 rooms.",
  },
  {
    label: "Area 5: northwest",
    value: "Retail buildings up to three stories.",
  },
  {
    label: "Whole site",
    value: "1,499 residential units, 5,714 parking spaces and about 4.2 million square feet.",
  },
];

export default function PacificPlacePage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "Clark County commissioners have approved plans for a 28-acre resort, condo and office project where Spring Mountain Road meets I-15, News 3 reports. The site was first approved for a resort in 2007. Here's what's in the new version and what still has to happen.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on this corridor and what's getting approved around the valley.",
        stories: [
          {
            name: "Spring Mountain Road Construction",
            href: "/guides/spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas",
            category: "Local Feature",
            dek: "Why the road is torn up between Rainbow and Decatur, and how long it lasts.",
          },
          {
            name: "Summit House Condo Towers",
            href: "/guides/summit-house-downtown-summerlin-condo-towers",
            category: "Local Feature",
            dek: "Two 21-story towers approved near Downtown Summerlin the same week.",
          },
          {
            name: "Vegas Loop Downtown",
            href: "/guides/vegas-loop-downtown-las-vegas-tunnel-expansion",
            category: "Local Feature",
            dek: "Where the tunnels are headed next.",
          },
        ],
      }}
      ctas={{
        heading: "Trying to make sense of what's getting built?",
        body:
          "A lot gets approved in this valley, and not all of it gets built. If you're deciding where to live and want a straight answer about what's going up nearby, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you take Spring Mountain Road west from the Strip, the first blocks after I-15 are low-rise shops, offices and industrial buildings. The plan for the south side of the road is a lot taller: a 65-story resort, a 40-story condo hotel, offices, shops and 1,499 homes, all under the name Pacific Place. News 3 reported Dec. 21 that Clark County commissioners approved it. That's real news for Chinatown, but it doesn't mean cranes are coming. The county first approved a resort here in July 2007."
      />

      <StorySection heading="What's in the plan">
        <p className="text-body-lg text-lvinit-warmgray">
          The site covers 28.26 acres south of Spring Mountain Road and just
          west of I-15, along Highland Drive and Polaris Avenue down to Twain
          Avenue. The Rio is right across Twain from the southwest corner.
          County documents split the project into five areas:
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {areas.map((a) => (
            <div key={a.label} className="border-t-2 border-lvinit-blue pt-4">
              <p className="text-body font-semibold text-lvinit-black">{a.label}</p>
              <p className="mt-1 text-body text-lvinit-warmgray">{a.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-body text-lvinit-warmgray">
          Figures from the Clark County staff report for WS-26-0705.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          You may see other numbers floating around. Casino.org described a
          71-story, 754-foot version in mid-December, then updated its story
          to 65 stories and 659 feet. The 2,700 hotel rooms and 1,120 resort
          condos that also get mentioned belong to the 2007 plan.
        </p>
      </StorySection>

      <StorySection muted heading="Approved in 2007, extended again and again">
        <p className="text-body-lg text-lvinit-warmgray">
          The county approved the original resort zoning in July 2007, then
          extended it in 2010, 2013, 2016, 2018 and 2023. The sixth extension
          was on the Dec. 16 agenda next to the new design, and Casino.org
          reports it was granted that day.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The owner told the county it bought the property in 2018 to develop
          a resort and casino, and that the economy had only recently
          stabilized enough to do it. It asked for two more years.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          County staff supported the extension, with a warning. Their report
          says no technical studies had been submitted since 2007 and there
          was no construction or completed development agreement to point to.
          They saw the new design as a sign the owner is ready to move, but
          said they may not support another extension, particularly if
          there&rsquo;s no progress. The deadline staff proposed for that
          older approval is Sept. 1, 2027, unless it&rsquo;s extended again.
        </p>
      </StorySection>

      <StorySection heading="The traffic problem staff flagged">
        <p className="text-body-lg text-lvinit-warmgray">
          Staff liked a lot about the project. They called the site
          &ldquo;generally well designed&rdquo; and said it suits higher
          density because it sits by the freeway and a major street with bus
          service. They still recommended denying the design review, and the
          reason was driveways.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The county wants 150 feet of &ldquo;throat depth,&rdquo; meaning
          room for cars to pull in off the street before they hit traffic
          inside the property. Several of the Highland Drive driveways fall
          far short of that. One has 10 feet and another has 9. Given the
          traffic a project this size would bring, staff said the driveways
          should meet the standard. The developer&rsquo;s position is that
          they&rsquo;ll handle the expected traffic without hurting the
          neighbors.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The Paradise Town Advisory Board split its advice. It recommended
          approving the new design and denying the extension. Both the board
          and staff only advise. Commissioners make the decision.
        </p>
      </StorySection>

      <StorySection muted heading="What has to happen before anything goes up">
        <p className="text-body-lg text-lvinit-warmgray">
          Going by the conditions staff proposed, there&rsquo;s a long list
          between approval and a tower:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">A plan for the impacts.</span>{" "}
            The developer has to address them or sign a development agreement
            with the county. Some early grading and foundation work could
            start before that agreement is adopted.
          </li>
          <li>
            <span className="text-lvinit-black">
              Money set aside in case it stalls.
            </span>{" "}
            Before grading or building permits, the county would want a
            decommissioning plan backed by a bond or other security, so
            there&rsquo;s a way to deal with the site if construction stops.
          </li>
          <li>
            <span className="text-lvinit-black">Airspace clearance.</span>{" "}
            The towers reach into protected airspace around Harry Reid
            International Airport, so building permits depend on a federal
            no-hazard finding or a county equivalent. A project spokesperson
            said the FAA has approved the 659-foot height, Fox5 reports. I haven&rsquo;t seen the FAA document.
          </li>
          <li>
            <span className="text-lvinit-black">
              Drainage and traffic studies,
            </span>{" "}
            plus any land the county needs for its Spring Mountain Road
            improvements.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Then there&rsquo;s paying for it. Casino.org looked and found no
          construction financing, casino operator, timetable or opening date.
          I didn&rsquo;t find any either.
        </p>
      </StorySection>

      <StorySection heading="What it means for Chinatown">
        <p className="text-body-lg text-lvinit-warmgray">
          For now, nothing changes. If you eat, shop or work along Spring
          Mountain, there&rsquo;s no announced start date to plan around, and
          nothing I read says any business on the site is closing.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If it does get built, it would change how you arrive in Chinatown.
          Today the freeway end of Spring Mountain is something you drive
          through to get to the restaurants. This would put two hotels, a
          condo hotel, offices and close to 1,500 homes there. That&rsquo;s a
          lot of potential customers, and a lot more cars on Spring Mountain.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The road itself is the piece to watch. The county is{" "}
          <Link
            href="/guides/spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas"
            className={linkCls}
          >
            rebuilding Spring Mountain between Rainbow and Decatur
          </Link>{" "}
          right now. News 3 reported in August that a later phase would run
          from Decatur to I-15, past this site, and could remove a westbound
          lane to make room for wider sidewalks and trees. That phase had no
          final timeline. A narrower, more walkable street and a resort with
          5,714 parking spaces would have to work together.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          My take: treat this as a serious plan with a long way to go. A
          full redesign is a sign the owner still wants to build. But I
          wouldn&rsquo;t pick a place to live or sign a lease because
          of it until there&rsquo;s financing and a start date. If
          you&rsquo;re still figuring out which part of the valley fits you,
          the{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          is a better place to start.
        </p>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The official vote.</span> The
            county&rsquo;s online record didn&rsquo;t show a result for these
            items when I checked Dec. 22. The approval here comes from News 3,
            and the extension from Casino.org. Neither gives a vote count.
          </li>
          <li>
            <span className="text-lvinit-black">The final conditions.</span>{" "}
            The ones above are what staff proposed. Commissioners may have
            changed them, and I don&rsquo;t know how they handled the
            driveways.
          </li>
          <li>
            <span className="text-lvinit-black">Condo prices or sales.</span>{" "}
            Nothing I read mentions either.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          There are no photos here because LVINIT doesn&rsquo;t have its own
          shots of the site yet.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County</span>, staff
            reports for the Dec. 16, 2026 zoning meeting:{" "}
            <a href={SRC.design} className={extCls} target="_blank" rel="noopener noreferrer">
              design review and waivers (WS-26-0705)
            </a>
            ,{" "}
            <a href={SRC.extension} className={extCls} target="_blank" rel="noopener noreferrer">
              sixth extension (ET-25-400110)
            </a>{" "}
            and{" "}
            <a href={SRC.rezone} className={extCls} target="_blank" rel="noopener noreferrer">
              2.11-acre rezoning (ZC-26-0704)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 / KSNV</span>,{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              plans approved near Chinatown
            </a>
            , Dec. 21, 2026, and{" "}
            <a href={SRC.news3Road} className={extCls} target="_blank" rel="noopener noreferrer">
              Spring Mountain Road upgrades
            </a>
            , August 2026
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 / KVVU</span>,{" "}
            <a href={SRC.fox5} className={extCls} target="_blank" rel="noopener noreferrer">
              65-story resort proposed near Las Vegas Chinatown
            </a>
            , Dec. 16, 2026
          </li>
          <li>
            <span className="text-lvinit-black">Casino.org</span>,{" "}
            <a href={SRC.casino} className={extCls} target="_blank" rel="noopener noreferrer">
              Pacific Place casino project resurfaces
            </a>
            , Dec. 13, 2026, updated Dec. 20
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
