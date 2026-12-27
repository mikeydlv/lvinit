import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT: Marble Manor redevelopment, Historic Westside. Built by
// the LVINIT Daily Publisher (2026-12-27) from Local Radar primary assignment
// LR-MARBLE-MANOR-REDEVELOPMENT-HISTORIC-WESTSIDE.
//
// FACT DISCIPLINE (read 2026-12-27 unless noted):
// - PRIMARY: City Council action minutes, Dec 16, 2026 (items 16, 34a, 34b).
// - PRIMARY: Planning Commission packet, Nov 10, 2026, item 36 staff report:
//   phase counts 138/223/166, commercial space, plaza, parking, "since 1953".
// - PRIMARY: SNRHA Choice Neighborhood page (unit mix, dates, right to return),
//   Fall 2026 newsletter (status, relocation, history, $400M) and naming page.
// - PRIMARY: City fact sheet for Phase 2B (Aug 5, 2026 council packet).
// - Lender release (Phase 1 income mix). NVBEX, Nov 13 (developer interview).
// - Review-Journal, Dec 24 (framing; Feb 2028 target): read by Local Radar on
//   Dec 25; returned 403 today. Attributed.
// OMITTED / CONFLICTS: SNRHA's page has an older five-phase unit split, so only
//   its totals are used. Phase 3 bedroom counts in the staff report add to 151,
//   not 166. The agenda's 10,000 sq ft was cut to 6,355. Phase corners conflict
//   between sources. Phase 2 start is not confirmed. No Marble Manor application
//   was found. The Feb 25 date on the naming page carries no label.
// IMAGERY: no first-party Marble Manor photo exists. Photoless hero, editorial
//   cover. The bar is drawn from SNRHA's published totals.
// REFRESH: when leasing opens, Phase 2 starts, or a new name is chosen.
// ---------------------------------------------------------------------------

const PATH = "/guides/marble-manor-redevelopment-historic-westside-las-vegas";
const TITLE =
  "Marble Manor: What's Being Built on Las Vegas's Historic Westside";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  minutes: "https://lasvegas.primegov.com/Public/CompiledDocument/63063",
  staff: "https://lasvegas.primegov.com/Public/CompiledDocument/62412",
  snrha:
    "https://www.snvrha.org/about/initiatives/choice-neighborhood-initiative",
  naming:
    "https://www.snvrha.org/about/initiatives/building-name-submissions",
  newsletter:
    "https://cdn.prod.website-files.com/6578d5f8bf00aeb22afcf651/6b17005a96f24298ff333302_6aeb6615395e29fb5ea6fff2_FINAL%20New%20Beginnings%20Newsletter%20-Fall%202026%20(digital).pdf",
  factSheet:
    "https://www.business.nv.gov/contentassets/8d641e4d9ed747c4960543c5e92f5dc1/agenda-packet-2---resolutions-to-director.pdf",
  lender:
    "https://www.westernalliancebancorporation.com/news/western-alliance-bank-finances-33m-first-phase-of-historic-marble-manor-redevelopment",
  nvbex:
    "https://nevbex.com/2026/11/13/marble-manor-redevelopment-phases-las-vegas/",
  rj: "https://www.reviewjournal.com/business/housing/first-new-homes-taking-shape-in-las-vegas-public-housing-overhaul-3931130/",
};

const meta: StoryMeta = {
  title: "Marble Manor Redevelopment: Las Vegas Historic Westside | LVINIT",
  headline: TITLE,
  description:
    "Marble Manor's 235 public housing units are being replaced with 627 homes. What the city approved in December, who the homes are for, and when the first ones could open.",
  path: PATH,
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Marble Manor", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

/** SNRHA's published totals. They add up to 627. */
const MIX = [
  {
    units: 235,
    label: "Replacement homes",
    note: "One for each unit in the original complex.",
    color: "#2B6CB0",
  },
  {
    units: 254,
    label: "Tax-credit homes",
    note: "Rentals with household income limits.",
    color: "#C8A46A",
  },
  {
    units: 138,
    label: "Unrestricted homes",
    note: "No income limit. Rent is set by the market.",
    color: "#6E6A63",
  },
];

function UnitMix() {
  return (
    <figure className="mt-8 border border-lvinit-lightgray bg-lvinit-white p-6">
      <div className="flex h-10 w-full gap-0.5" aria-hidden="true">
        {MIX.map((m) => (
          <div
            key={m.label}
            style={{ flexGrow: m.units, flexBasis: 0, backgroundColor: m.color }}
          />
        ))}
      </div>
      <ul className="mt-6 grid gap-6 sm:grid-cols-3">
        {MIX.map((m) => (
          <li key={m.label}>
            <span
              aria-hidden="true"
              className="block h-1 w-10"
              style={{ backgroundColor: m.color }}
            />
            <span className="mt-3 block font-display text-heading-sm font-bold text-lvinit-black">
              {m.units}
            </span>
            <span className="block text-body font-semibold text-lvinit-black">
              {m.label}
            </span>
            <span className="mt-1 block text-body text-lvinit-warmgray">
              {m.note}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-6 text-caption text-lvinit-warmgray">
        All 627 planned homes. Source: Southern Nevada Regional Housing
        Authority.
      </figcaption>
    </figure>
  );
}

export default function MarbleManorPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "A 1953 public housing complex is becoming 627 new homes. The city just approved the next 166.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's being built in and around downtown.",
        stories: [
          {
            name: "The Foundry at Cashman",
            href: "/guides/the-foundry-lennar-cashman-downtown-las-vegas",
            category: "Growth & Development",
            dek: "Lennar's for-sale neighborhood on the old Cashman Center site.",
          },
          {
            name: "Gholson Landing",
            href: "/guides/gholson-landing-affordable-housing-east-las-vegas",
            category: "Homes & Real Estate",
            dek: "121 affordable apartments that opened in east Las Vegas this fall.",
          },
          {
            name: "Downtown & the Arts District",
            href: "/neighborhoods/downtown-arts-district",
            category: "Neighborhoods",
            dek: "What it's like to live in the middle of downtown.",
          },
        ],
      }}
      ctas={{
        heading: "Trying to make sense of downtown?",
        body: "A lot is changing in and around it. If you're figuring out where you'd fit, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Marble Manor has stood on the Historic Westside since 1953. Now its 235 public housing units are being replaced with 627 new homes, built in five phases. On December 16, the Las Vegas City Council approved Phase 3, which adds 166 of them."
      />

      <StorySection heading="Where it is">
        <p className={pCls}>
          The site is close to 36 acres, bordered by Washington Avenue,
          McWilliams Avenue, H Street and N Street. The bank financing the first
          phase puts it less than two miles northwest of downtown.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The Southern Nevada Regional Housing Authority owns the land and is
          building the project with Brinshore Development. A $50 million federal
          grant is helping pay for it. The housing authority puts the full cost
          at about $400 million.
        </p>
      </StorySection>

      <StorySection muted heading="Who the 627 homes are for">
        <p className={pCls}>
          It&rsquo;s a mix, so calling the whole thing public housing or
          affordable housing would be wrong. About 22 percent of the homes will
          have no income limit at all.
        </p>
        <UnitMix />
        <p className={`mt-8 ${pCls}`}>
          In Phase 1, for example, 108 of the 138 rentals are reserved for
          families earning up to 60 percent of the area median income, and 30
          are market rate. The homes range from one bedroom to five.
        </p>
      </StorySection>

      <StorySection heading="What the city approved in December">
        <p className={pCls}>
          The Phase 3 vote was 7-0. The approved plan covers a little over seven
          acres and includes:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>166 homes in buildings up to four stories tall</li>
          <li>A 28,800-square-foot plaza along J Street</li>
          <li>6,355 square feet of commercial space</li>
          <li>256 parking spaces</li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          If you saw 10,000 square feet of commercial space on the agenda, that
          was the earlier number. City staff noted the plan had been cut back.
        </p>
        <p className={`mt-5 ${pCls}`}>
          At the same meeting, the council approved an agreement to donate and
          plant an estimated 388 trees at Marble Manor. On a hot sidewalk in
          July, that may matter as much as anything on this list.
        </p>
      </StorySection>

      <StorySection muted heading="Where each phase stands">
        <ul className={listCls}>
          <li>
            <span className="text-lvinit-black">Phase 1, 138 homes:</span> Under
            construction. The groundbreaking was April 9, 2026, and the
            Review-Journal reported on December 24 that two-story townhomes are
            being framed.
          </li>
          <li>
            <span className="text-lvinit-black">Phase 2, 223 homes:</span>{" "}
            Approved, and the old buildings are down. The developer expected to
            start by the end of 2026. We couldn&rsquo;t confirm that it has.
          </li>
          <li>
            <span className="text-lvinit-black">Phase 3, 166 homes:</span>{" "}
            Approved December 16. The trade publication NVBEX reports a
            construction start around the end of 2027.
          </li>
          <li>
            <span className="text-lvinit-black">Phases 4 and 5:</span> The last
            100 or so homes. Still being planned.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          The housing authority&rsquo;s schedule has the final phase finishing in
          January 2032, and it says the dates can change.
        </p>
      </StorySection>

      <StorySection heading="When people could move in">
        <p className={pCls}>
          The dates don&rsquo;t agree yet. In November, NVBEX reported the first
          residents would move in during summer 2027. The contractor is aiming to
          finish Phase 1 by February 2028, according to the Review-Journal. The
          housing authority&rsquo;s page says spring 2028.
        </p>
        <p className={`mt-5 ${pCls}`}>
          We also didn&rsquo;t find an application or a leasing date for the new
          homes. If someone says they can get you on a list, check with the
          housing authority first at{" "}
          <a href="tel:+17024773100" className={extCls}>
            (702) 477-3100
          </a>
          .
        </p>
      </StorySection>

      <StorySection muted heading="What happens to the people who live there">
        <p className={pCls}>
          The housing authority says residents in good standing with their lease
          have the right to come back once the new homes are ready. It also says
          they get help finding a place in the meantime and don&rsquo;t pay to
          move.
        </p>
        <p className={`mt-5 ${pCls}`}>
          In its fall newsletter, 58 residents were still on site. The housing
          authority expects everyone to be moved by March 1, 2027. The
          last phase isn&rsquo;t due until 2032, so for some families the wait
          could be long.
        </p>
      </StorySection>

      <StorySection heading="What it adds for the neighborhood">
        <p className={pCls}>
          The part neighbors may use most is the Green Spine, a park that will
          run east to west through the site and link the phases together. City
          documents for Phase 2 also list an early learning center, a fitness
          center, a community garden and retail space.
        </p>
        <p className={`mt-5 ${pCls}`}>
          We found no announced shops or restaurants, so don&rsquo;t count on a
          particular store yet.
        </p>
        <p className={`mt-5 ${pCls}`}>
          It isn&rsquo;t the only thing going up nearby. ShareWESTSIDE, a
          five-story building with 104 homes at D and Jefferson, opened in June.
          A{" "}
          <Link
            href="/guides/ccsd-facility-master-plan-school-consolidations-las-vegas"
            className={linkCls}
          >
            new Matt Kelly Elementary campus
          </Link>{" "}
          is planned for the 2027-28 school year. And east of I-15,{" "}
          <Link
            href="/guides/the-foundry-lennar-cashman-downtown-las-vegas"
            className={linkCls}
          >
            Lennar&rsquo;s Foundry project
          </Link>{" "}
          is adding homes for sale.
        </p>
      </StorySection>

      <StorySection muted heading="The history worth knowing">
        <p className={pCls}>
          Before it was a construction site, Marble Manor was an organizing
          ground. In the late 1960s, Alversa Beals began bringing its mothers
          together over the problems their families faced. When Nevada cut
          welfare, that grew into a movement with Ruby Duncan as one of its
          best-known leaders. In 1971, they took their protest to Caesars
          Palace.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Duncan later co-founded Operation Life, which brought medical clinics,
          a library and daycare to the Westside. The housing authority says
          it&rsquo;s putting together a documentary and oral history project so
          those stories don&rsquo;t go away with the buildings.
        </p>
      </StorySection>

      <StorySection heading="You can help name it">
        <p className={pCls}>
          The new community won&rsquo;t necessarily be called Marble Manor. The
          housing authority is taking name suggestions now, and it wants ones
          that honor the Westside&rsquo;s heritage. You can send in more than
          one, using a separate form for each.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The page shows a date of February 25, 2027, without saying what
          it&rsquo;s for. Treat it as the deadline to be safe.{" "}
          <a
            href={SRC.naming}
            className={extCls}
            target="_blank"
            rel="noopener noreferrer"
          >
            Submit a name here
          </a>
          .
        </p>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,{" "}
            <a href={SRC.minutes} className={extCls} target="_blank" rel="noopener noreferrer">
              City Council action minutes, Dec. 16, 2026
            </a>
            ;{" "}
            <a href={SRC.staff} className={extCls} target="_blank" rel="noopener noreferrer">
              Planning Commission packet, Nov. 10, 2026
            </a>{" "}
            (item 36, very large file); and{" "}
            <a href={SRC.factSheet} className={extCls} target="_blank" rel="noopener noreferrer">
              Phase 2B fact sheet
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">
              Southern Nevada Regional Housing Authority
            </span>
            ,{" "}
            <a href={SRC.snrha} className={extCls} target="_blank" rel="noopener noreferrer">
              Choice Neighborhood page
            </a>
            ,{" "}
            <a href={SRC.newsletter} className={extCls} target="_blank" rel="noopener noreferrer">
              Fall 2026 newsletter
            </a>{" "}
            and{" "}
            <a href={SRC.naming} className={extCls} target="_blank" rel="noopener noreferrer">
              name submissions page
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Western Alliance Bank</span>,{" "}
            <a href={SRC.lender} className={extCls} target="_blank" rel="noopener noreferrer">
              Phase 1 financing announcement, July 6, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">NVBEX</span>,{" "}
            <a href={SRC.nvbex} className={extCls} target="_blank" rel="noopener noreferrer">
              interview with Brinshore&rsquo;s president, Nov. 13, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Las Vegas Review-Journal</span>,{" "}
            <a href={SRC.rj} className={extCls} target="_blank" rel="noopener noreferrer">
              Dec. 24, 2026
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
