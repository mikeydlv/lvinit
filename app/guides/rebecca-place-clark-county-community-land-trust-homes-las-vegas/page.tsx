import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// HOMES & REAL ESTATE: Rebecca Place, the first development of Clark County's
// Welcome Home Community Land Trust, now pouring foundations in the northwest
// valley. Built by the LVINIT Daily Publisher (2026-12-18) from Local Radar
// primary assignment LR-REBECCA-PLACE-CLT-HOMES-NW.
//
// FACT DISCIPLINE (verified this run, 2026-12-18):
// - County Rebecca Place page (PRIMARY, read): Welcome Home CLT; 3- and
//   4-bedroom single-story homes steps from Estelle Park; NE corner of Tropical
//   Pkwy and Rebecca Road, 89130; near CC-215 and N. Jones Blvd; 3% down;
//   minimum household size of two; "First Round of Applications open 11/16";
//   orientation first; plan sizes, development costs and affordable price
//   ranges as quoted below; renderings virtually staged.
// - County available-homes page (PRIMARY, read): Rebecca Place is a 30-lot
//   single-family development in the City of Las Vegas for households up to
//   100% AMI; second development Cactus Trails on BLM land, approx. 210 homes,
//   up to 80% AMI. (Resolves the 30-vs-39 count conflict: county says 30.)
// - County CLT landing page (PRIMARY, read): CLT owns land, homeowner owns the
//   home; shared equity; resale keeps homes available; contact and hours.
// - County homeownership-steps and orientation pages (PRIMARY, read): the
//   11-step process, homebuyer education, preferred lender, lottery, 45-60 day
//   closing, ground lease; orientation covers the ground lease and resale
//   restriction; all household members on the loan/title must attend;
//   in-person at the Government Center (cap 40), virtual, English and Spanish.
// - Fox5 Dec 17 (read, citing the county): foundations being poured for 30
//   homes; incomes 80%-100% AMI, $68,000-$85,000 for a family of three.
// - Fox5 Nov 28 (read): ~1,300 signed up for orientation; lottery; CLT
//   manager Margoth Tello quote; designed not to generate large profits;
//   editor's note: no required time to stay in the home.
// OMITTED: move-in month (Fox5 Nov 28 "around February" predates foundations),
//   whether the first lottery has been drawn, ground-lease fee and resale
//   formula (brochure not read), Fox5's "Rainbow Road" location, the 39-home
//   figure, any computed discount or appreciation figure.
// IMAGERY: no first-party Rebecca Place / Estelle Park photo in the image
//   library (54 images searched) and none added the morning of the run. County
//   renderings belong to the county and are not used. Photoless hero; card
//   uses a generated editorial cover. No image-library usage applies.
//   node scripts/generate-guide-cover.mjs --slug rebecca-place-clark-county-community-land-trust-homes-las-vegas \
//     --category "Buyer Guide" --subject "Rebecca Place" \
//     --out rebecca-place-community-land-trust-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/rebecca-place-clark-county-community-land-trust-homes-las-vegas";
const TITLE =
  "Rebecca Place: What Clark County’s New Land-Trust Homes Cost and Who Qualifies";
const SRC = {
  rebecca:
    "https://www.clarkcountynv.gov/government/departments/community_housing_office/community_land_trust/rebecca-place",
  clt: "https://www.clarkcountynv.gov/government/departments/community_housing_office/community_land_trust/",
  available:
    "https://www.clarkcountynv.gov/government/departments/community_housing_office/community_land_trust/available-homes",
  steps:
    "https://www.clarkcountynv.gov/government/departments/community_housing_office/community_land_trust/homeownership-steps",
  orientation:
    "https://www.clarkcountynv.gov/government/departments/community_housing_office/community_land_trust/information-session-orientation",
  fox5Dec: "https://www.fox5vegas.com/2026/12/17/clark-county-pours-foundations-30-community-land-trust-homes/",
  fox5Nov: "https://www.fox5vegas.com/2026/11/28/you-can-apply-own-an-affordable-home-las-vegas/",
};
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const meta: StoryMeta = {
  title: "Rebecca Place Land-Trust Homes: Prices & Who Qualifies | LVINIT",
  headline: TITLE,
  description:
    "Clark County is pouring foundations for 30 Welcome Home Community Land Trust homes at Rebecca Place in northwest Las Vegas, priced from about $267,400. What they cost, who qualifies, how a land trust works and how to start.",
  path: PATH,
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Rebecca Place land-trust homes", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const plans = [
  {
    plan: "Plan 1A / 1B",
    layout: "3 bedrooms, 3 baths",
    size: "1,871 sq ft",
    cost: "$409,050",
    price: "about $267,400 – $311,100",
  },
  {
    plan: "Plan 2A / 2B",
    layout: "3 bedrooms + den, 3 baths",
    size: "2,206 sq ft",
    cost: "$419,080",
    price: "about $294,000 – $341,200",
  },
  {
    plan: "Plan 3A / 3B",
    layout: "4 bedrooms + office, 3.5 baths",
    size: "2,404 sq ft",
    cost: "$419,080",
    price: "about $294,000 – $341,200",
  },
];

export default function RebeccaPlacePage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Homes & Real Estate",
        headline: TITLE,
        subheadline:
          "Thirty new single-story homes in the northwest valley, sold well below what they cost to build. The catch: you buy the house, not the land.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on getting into a home in Las Vegas.",
        stories: [
          {
            name: "You don't need 20% down to buy here",
            href: "/guides/las-vegas-down-payment-assistance-programs-2026",
            category: "Buyer Guide",
            dek: "FHA, VA and Nevada's down-payment-assistance programs, explained.",
          },
          {
            name: "Las Vegas starter home prices",
            href: "/guides/las-vegas-starter-home-prices-2026",
            category: "Market Watch",
            dek: "What an entry-level home costs on the open market.",
          },
          {
            name: "Buying new construction in Las Vegas",
            href: "/guides/buying-new-construction-las-vegas",
            category: "Buyer Guide",
            dek: "How buying from a builder actually works here.",
          },
        ],
      }}
      ctas={{
        heading: "Weighing a land-trust home against the open market?",
        body:
          "A land-trust home isn't the right fit for everyone, and neither is a regular resale. If you want a straight local read on your options, ask me.",
      }}
    >
      <StoryLede
        kicker="Homes & Real Estate"
        lead="Clark County's first land-trust neighborhood is coming out of the ground. Crews are pouring foundations for 30 homes at Rebecca Place, near Tropical Parkway and Rebecca Road in the northwest valley, Fox5 reported on Dec. 17, citing the county. These are new single-story, three- and four-bedroom homes offered through the county's Welcome Home Community Land Trust at prices starting around $267,400, for first-time buyers who meet the income rules. Applications opened Nov. 16. Here's what they cost, who can buy one, and the part people tend to miss: how a land trust works."
      />

      <StorySection heading="Where Rebecca Place is">
        <p className="text-body-lg text-lvinit-warmgray">
          The county lists the site at the northeast corner of Tropical
          Parkway and Rebecca Road (ZIP 89130), near the 215 and North Jones
          Boulevard. It sits inside the City of Las Vegas, right next to
          Estelle Park, with the 215 Beltway close by for getting across
          town.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Rebecca Place is small on purpose: the county describes it as a
          30-lot single-family development. It&rsquo;s the first project in
          the Welcome Home program. A second, much larger one, Cactus Trails,
          is planned on land the county secured from the Bureau of Land
          Management, for roughly 210 homes.
        </p>
      </StorySection>

      <StorySection muted heading="What the homes cost">
        <p className="text-body-lg text-lvinit-warmgray">
          There are three floor plans, each in two versions. The county
          publishes both what each home costs to develop and the
          &ldquo;affordable&rdquo; price range a buyer would pay:
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {plans.map((p) => (
            <div key={p.plan} className="border-t-2 border-lvinit-blue pt-4">
              <p className="text-body font-semibold text-lvinit-black">{p.plan}</p>
              <p className="mt-1 text-body text-lvinit-warmgray">
                {p.layout} · {p.size}
              </p>
              <p className="mt-3 text-body text-lvinit-black">
                Buyer price: {p.price}
              </p>
              <p className="mt-1 text-body text-lvinit-warmgray">
                Development cost: {p.cost}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Purchases require a 3% down payment. The county publishes a price
          range for each plan rather than a single sticker price, so ask at
          orientation where you&rsquo;d land in it. The county&rsquo;s interior images are virtually
          staged, and the homes don&rsquo;t come furnished.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          For a sense of scale, compare those prices with what an{" "}
          <Link href="/guides/las-vegas-starter-home-prices-2026" className={linkCls}>
            entry-level home costs on the open market here
          </Link>
          . But don&rsquo;t compare them one to one. You&rsquo;re buying a
          different thing.
        </p>
      </StorySection>

      <StorySection heading="How a land trust works (the part to understand first)">
        <p className="text-body-lg text-lvinit-warmgray">
          In a community land trust, the trust owns the land under the home
          and you own the house itself. You lease the land through a ground
          lease. That split is how the price comes down: you&rsquo;re not
          paying for the dirt.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The tradeoff shows up when you sell. The county calls this a
          &ldquo;shared equity&rdquo; model. When the home is resold, the
          trust makes sure it stays affordable for the next buyer, so the
          home comes with a resale restriction. You can build some equity,
          but county officials told Fox5 the program is designed not to
          generate large profits. If you&rsquo;re buying mainly as an
          investment that rides the market, this isn&rsquo;t that.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          One thing that is flexible: the county told Fox5 there&rsquo;s no
          set length of time you have to live in the home.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The details that matter most, the ground-lease terms and exactly
          how the resale price is calculated, are covered in the
          county&rsquo;s orientation and brochure. Read them before you get
          attached to a floor plan.
        </p>
      </StorySection>

      <StorySection muted heading="Who qualifies">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Income.</span> The county
            says Rebecca Place is for households up to 100% of Area Median
            Income. Fox5, citing the county, put the range at 80% to 100% of
            AMI, which works out to about $68,000 to $85,000 a year for a
            family of three.
          </li>
          <li>
            <span className="text-lvinit-black">Household size.</span>{" "}
            Current projects require at least two people in the household,
            meaning everyone who will live together permanently at the
            address.
          </li>
          <li>
            <span className="text-lvinit-black">First-time buyers.</span>{" "}
            The program is aimed at first-time homeowners.
          </li>
          <li>
            <span className="text-lvinit-black">Lottery, not first come.</span>{" "}
            Approved applications go into a lottery. If you aren&rsquo;t
            picked, you move to the next lottery you&rsquo;re eligible for
            without reapplying.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Interest is real. About 1,300 people had signed up for an
          orientation by late November, the county told Fox5.
          &ldquo;We see young families. We see single moms. Older adults with
          their even older parents,&rdquo; Community Land Trust manager
          Margoth Tello said.
        </p>
      </StorySection>

      <StorySection heading="How to start">
        <p className="text-body-lg text-lvinit-warmgray">
          Everything starts with a free, one-hour orientation that covers how
          the trust works, the ground lease and resale restriction, and the
          buying process. Everyone in the household who will be on the
          mortgage or the title has to attend, including a spouse or partner.
          Sessions run virtually and in person at the Clark County
          Government Center, in English and Spanish.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          After that, the county lays out the steps:
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-body-lg text-lvinit-warmgray">
          <li>Attend orientation and a homebuyer education session, then complete a pre-application.</li>
          <li>Get referred to one of the program&rsquo;s preferred lenders.</li>
          <li>Apply when homes you qualify for become available.</li>
          <li>Application review, then the lottery.</li>
          <li>If selected, meet with the trust team, sign a sales agreement and go into escrow.</li>
          <li>Closing, which the county says can take around 45 to 60 days.</li>
          <li>Move in and sign the ground lease.</li>
        </ol>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The Welcome Home office is at (702) 455-1709 and
          ccclt@clarkcountynv.gov, Monday through Thursday, 7 a.m. to 5:30
          p.m. Orientation sign-ups are on the{" "}
          <a href={SRC.orientation} className={extCls} target="_blank" rel="noopener noreferrer">
            county&rsquo;s orientation page
          </a>
          .
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you don&rsquo;t qualify, or you&rsquo;d rather own the land too,
          there are other ways to get in with a smaller down payment. Our{" "}
          <Link href="/guides/las-vegas-down-payment-assistance-programs-2026" className={linkCls}>
            guide to Las Vegas down-payment assistance
          </Link>{" "}
          walks through them, and{" "}
          <Link href="/guides/buying-new-construction-las-vegas" className={linkCls}>
            buying new construction from a builder
          </Link>{" "}
          is its own process worth understanding.
        </p>
      </StorySection>

      <StorySection muted heading="Why this matters">
        <p className="text-body-lg text-lvinit-warmgray">
          Thirty homes won&rsquo;t move the Las Vegas housing market. What it
          does is open a different door: a new, detached, single-story home
          in the northwest valley, priced for households earning up to the
          area median. Rebecca Place is also the county&rsquo;s first run at
          a model it already plans to repeat at a much larger scale with
          Cactus Trails.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s also one piece of a broader push to get more affordable
          housing on the ground, including{" "}
          <Link
            href="/guides/blm-affordable-housing-land-sales-flamingo-riley-silver-desert-estates"
            className={linkCls}
          >
            federal land being offered for affordable housing
          </Link>
          . If you&rsquo;re still figuring out where you&rsquo;d want to land
          in the valley, start with our{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="What we don't know yet">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">When the first owners move
            in.</span> A move-in target was mentioned in November, before
            foundations were poured. We&rsquo;re not repeating a month until
            the county confirms one.
          </li>
          <li>
            <span className="text-lvinit-black">Whether the first lottery has
            been drawn.</span> Not announced publicly.
          </li>
          <li>
            <span className="text-lvinit-black">Ground-lease fees and the
            resale formula.</span> Those are in the county&rsquo;s program
            materials; ask about them at orientation.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          LVINIT hasn&rsquo;t photographed Rebecca Place yet, so there are no
          photos here rather than borrowed renderings. We&rsquo;ll update this
          page as the homes go up.
        </p>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County Welcome Home
            Community Land Trust</span>, Rebecca Place page (plans, prices,
            location, requirements).{" "}
            <a href={SRC.rebecca} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Community
            Land Trust overview,{" "}
            <a href={SRC.clt} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
            ; Available Homes,{" "}
            <a href={SRC.available} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
            ; Homeownership Steps,{" "}
            <a href={SRC.steps} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
            ; Orientation,{" "}
            <a href={SRC.orientation} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;Clark County
            pours foundations for 30 community land trust homes,&rdquo; Dec.
            17, 2026.{" "}
            <a href={SRC.fox5Dec} className={extCls} target="_blank" rel="noopener noreferrer">
              fox5vegas.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;Applications
            are open for Clark County&rsquo;s Welcome Home Community Land
            Trust,&rdquo; Nov. 28, 2026.{" "}
            <a href={SRC.fox5Nov} className={extCls} target="_blank" rel="noopener noreferrer">
              fox5vegas.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
