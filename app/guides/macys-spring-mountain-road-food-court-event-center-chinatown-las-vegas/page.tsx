import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / CHINATOWN: conversion of the Macy's building at 4450
// Spring Mountain Rd. Built by the LVINIT Daily Publisher (2026-12-28) from
// Local Radar primary assignment LR-4450-SPRING-MTN-MACYS-BACKSTAGE-CONVERSION.
//
// FACT DISCIPLINE (all read 2026-12-28 unless noted):
// - PRIMARY: county staff report UC-26-0720 (Dec 16, 2026 agenda). Every plan
//   number, the distances to homes, the staff and town board recommendations.
// - APPROVAL: Politic Public's copy of the county record (item 32, 7-0, with
//   conditions) and ChinatownVegas.com, Dec 21. The county's own file still
//   showed no result today, so the vote is attributed.
// - SALE: What Now, June 16, 2026, and ChinatownVegas.com ($14.7M). The
//   Review-Journal original returned 403.
// - GROCERY: Fox5 (Dec 17) and ChinatownVegas.com only. Not in staff report.
// OMITTED / NOT CLAIMED: any Macy's closing (Fox5 says "former"; no closing
//   notice was found); tenants, start date, opening date, permits. The 58-foot
//   height waiver was dropped before the vote.
// IMAGERY: no first-party photo of the building or Chinatown exists. Photoless
//   hero, editorial cover. No image-library usage applies.
// REFRESH: when Macy's announces a closing, a tenant signs, or work starts.
// ---------------------------------------------------------------------------

const PATH =
  "/guides/macys-spring-mountain-road-food-court-event-center-chinatown-las-vegas";
const TITLE = "What's Planned for the Macy's Building on Spring Mountain Road";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  staff:
    "https://clark.legistar.com/View.ashx?M=F&ID=16197662&GUID=DF7F71DF-662E-431C-A0C4-D1DD49969A26",
  record: "https://politicpublic.com/meetings/3044/recap",
  chinatown: "https://chinatownvegas.com/this-week-in-chinatown-december-21-2026/",
  fox5: "https://www.fox5vegas.com/2026/12/17/65-story-resort-proposed-near-las-vegas-chinatown/",
  whatNow:
    "https://whatnow.com/las-vegas/retail/macys-in-spring-mountain-experiencing-change-in-ownership/",
  news3:
    "https://news3lv.com/news/local/clark-county-approves-57m-spring-mountain-road-upgrades",
};

const meta: StoryMeta = {
  title: "Macy's on Spring Mountain Road: Food Court & Event Center Plan | LVINIT",
  headline: TITLE,
  description:
    "Clark County approved plans to turn the Macy's building in Chinatown into shops, a food court and an event center. What's in the plan, why county staff objected, and what isn't decided.",
  path: PATH,
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Macy's building plan", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const PLAN = [
  {
    label: "Food court",
    value: "22,127 square feet, along with a mezzanine.",
  },
  {
    label: "Event center",
    value:
      "19,254 square feet, added onto the building, for concerts, exhibitions and private events.",
  },
  {
    label: "Two large stores",
    value: "Up to 35,434 square feet.",
  },
  {
    label: "Six smaller shops",
    value: "From 1,953 to 7,659 square feet each.",
  },
  {
    label: "Outdoor dining",
    value: "At the southwest corner of the building.",
  },
  {
    label: "Parking",
    value: "381 spaces for the whole center. The county requires 358.",
  },
];

export default function MacysSpringMountainPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The county approved a plan for shops, a food court and an event center in Chinatown. There's no opening date yet.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's changing along Spring Mountain Road.",
        stories: [
          {
            name: "Pacific Place",
            href: "/guides/pacific-place-resort-spring-mountain-road-chinatown-las-vegas",
            category: "Growth & Development",
            dek: "The 65-story resort planned where Chinatown meets I-15.",
          },
          {
            name: "Spring Mountain Road Construction",
            href: "/guides/spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas",
            category: "Growth & Development",
            dek: "Why the road is torn up between Rainbow and Decatur.",
          },
          {
            name: "New Orleans Square",
            href: "/guides/new-orleans-square-commercial-center-vacate-redevelopment-las-vegas",
            category: "Growth & Development",
            dek: "What's happening at the historic Commercial Center.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about living near Chinatown?",
        body: "If you want a straight answer about what's going up nearby and what it's like to live around it, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="The Macy's at Spring Mountain Road and Arville Street could become a place you go for dinner and a show. On December 16, Clark County approved a plan to split the building into shops, a food court and an event center. The new owners haven't announced a start date, and we found no notice that the Macy's is closing."
      />

      <StorySection heading="What's in the plan">
        <p className={pCls}>
          The address is 4450 Spring Mountain Road, in the Shan Tau Square
          shopping center. The county staff report lists:
        </p>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          {PLAN.map((p) => (
            <div key={p.label} className="border-t-2 border-lvinit-blue pt-4">
              <dt className="text-body font-semibold text-lvinit-black">
                {p.label}
              </dt>
              <dd className="mt-1 text-body text-lvinit-warmgray">{p.value}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-8 ${pCls}`}>
          The outside would be completely redone, with curved rooflines, wood,
          stone and metal screens. The report says the look is inspired by the
          cultures of East Asia. ChinatownVegas.com, which covers the
          neighborhood, says the plans also show a courtyard that could host
          night markets.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The other buildings in the center, including the tavern on the corner,
          aren&rsquo;t part of the remodel.
        </p>
      </StorySection>

      <StorySection muted heading="Is the Macy's closing?">
        <p className={pCls}>
          Not on any date we could find. Fox5 called it the &ldquo;former&rdquo;
          Macy&rsquo;s Backstage in its report on the plan, but ChinatownVegas.com
          says the approval doesn&rsquo;t set a closing date, and we didn&rsquo;t
          find an announcement from Macy&rsquo;s. If you&rsquo;re headed there,
          check the store&rsquo;s hours first.
        </p>
        <p className={`mt-5 ${pCls}`}>
          What did change is the owner. Las Vegas investors Huan
          &ldquo;Jeff&rdquo; Mai and Qing Zhong bought the building this year for
          $14.7 million. When the sale was reported in June, What Now said the
          store would carry on as usual. It has been there since 1994.
        </p>
      </StorySection>

      <StorySection heading="Will there be a grocery store?">
        <p className={pCls}>
          Maybe. Fox5 and ChinatownVegas.com both describe a grocery store as
          part of the project. The county staff report only mentions two large
          retail suites and doesn&rsquo;t say what goes in them. No grocery
          brand, restaurant or other tenant has been announced.
        </p>
      </StorySection>

      <StorySection muted heading="Why county staff said no">
        <p className={pCls}>
          Staff liked the design and said the new uses would add to
          Chinatown&rsquo;s dining and entertainment. They still recommended
          denying most of the request, because there are homes right behind the
          building and beside it.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Going from a department store to concerts, alcohol service and outdoor
          dining is a big jump in activity. By the report&rsquo;s measurements:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>The outdoor dining area is 73 feet from the nearest homes.</li>
          <li>
            The event center is 302 feet from the homes to the north and 315 feet
            from the homes to the west.
          </li>
          <li>
            The plan adds no new landscape buffer on the side facing homes. A
            6-foot block wall that&rsquo;s already there would stay.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          The developer argued that extra screening isn&rsquo;t needed because
          the property has operated without harming the neighbors. The Paradise
          Town Advisory Board recommended approval. Commissioners then passed it
          7-0, according to a copy of the county record published by Politic
          Public. The county&rsquo;s own online file didn&rsquo;t show a result
          when we checked on December 28.
        </p>
      </StorySection>

      <StorySection heading="What has to happen next">
        <p className={pCls}>
          This was a zoning approval, so it lets the owners move ahead but
          doesn&rsquo;t make them build. The conditions in that record include:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>
            The project has to get started within two years, or the approval
            expires unless the county extends it.
          </li>
          <li>
            The owners have to work with the county on any land needed for the
            Spring Mountain Road improvements.
          </li>
          <li>
            They need airspace clearance before building permits, because the
            site is close to Harry Reid International Airport.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          We found no construction schedule or opening date.
        </p>
      </StorySection>

      <StorySection muted heading="What it could mean for Chinatown">
        <p className={pCls}>
          Spring Mountain already has plenty of places to eat. An event center
          this size would give people another reason to come, and to stay after
          dinner. It would also bring show crowds to a street where parking is
          already a common complaint. The plan has 23 more spaces than the
          county requires, and we haven&rsquo;t seen how event nights would be
          handled.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The street is changing too. Crews are{" "}
          <Link
            href="/guides/spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas"
            className={linkCls}
          >
            rebuilding Spring Mountain from Rainbow to Decatur
          </Link>
          , just west of here. News 3 reported in August that a later phase would
          cover Decatur to I-15, which includes the stretch in front of this
          building, with wider sidewalks and one less westbound lane. At the
          freeway end, the county has also approved{" "}
          <Link
            href="/guides/pacific-place-resort-spring-mountain-road-chinatown-las-vegas"
            className={linkCls}
          >
            the Pacific Place resort plan
          </Link>
          .
        </p>
        <p className={`mt-5 ${pCls}`}>
          If you live nearby, watch for a tenant announcement or a closing notice
          from Macy&rsquo;s. Either one would say more about timing than the
          zoning vote does. And if you&rsquo;re still working out which part of
          the valley fits you, start with our{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County</span>,{" "}
            <a href={SRC.staff} className={extCls} target="_blank" rel="noopener noreferrer">
              staff report UC-26-0720, Dec. 16, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Politic Public</span>,{" "}
            <a href={SRC.record} className={extCls} target="_blank" rel="noopener noreferrer">
              copy of the Dec. 16 meeting record
            </a>{" "}
            (item 32)
          </li>
          <li>
            <span className="text-lvinit-black">ChinatownVegas.com</span>,{" "}
            <a href={SRC.chinatown} className={extCls} target="_blank" rel="noopener noreferrer">
              This Week in Chinatown, Dec. 21, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 / KVVU</span>,{" "}
            <a href={SRC.fox5} className={extCls} target="_blank" rel="noopener noreferrer">
              report on the Chinatown proposals, December 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">What Now</span>,{" "}
            <a href={SRC.whatNow} className={extCls} target="_blank" rel="noopener noreferrer">
              building sale, June 16, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 / KSNV</span>,{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              Spring Mountain Road upgrades, August 2026
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
