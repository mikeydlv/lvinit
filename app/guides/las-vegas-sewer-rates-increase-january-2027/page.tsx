import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// LIVING IN LAS VEGAS / HOMEOWNER COSTS: City of Las Vegas sewer fees, Jan 1,
// 2027. Built by the LVINIT Daily Publisher (2026-12-31) from Local Radar
// primary assignment LR-CLV-SEWER-RATES-JAN-2027.
//
// FACT DISCIPLINE (all read 2026-12-31):
// - PRIMARY: city post (Sept 16, 2026) for the 8.2%, $7.52 a quarter, $30.06 a
//   year, the 4.2% + 4% split, the $265 connection fee, budgets and the 20%
//   rebate; city release (July 20, 2026) for the last rebate round; city sewer
//   account page for due date, 15% penalty, owner's name and proration.
// - KTNV for the county district being a separate provider. Its $16,500/$18,900
//   rebate limits are superseded by the city's July release and aren't used.
// - The city's "This is Ward 2" page lists The Lakes (hero location).
// NOT CLAIMED: a full bill total, rates for homes with pools, condos or
//   apartments, next rebate dates or limits, or whether Henderson, North Las
//   Vegas or the county district change rates (their pages returned 403).
// IMAGERY: hero is a Media Image Library photo of The Lakes, first use.
// REFRESH: next rebate round, and the January 2028 rate.
// ---------------------------------------------------------------------------

const PATH = "/guides/las-vegas-sewer-rates-increase-january-2027";
const TITLE = "Las Vegas Sewer Bills Go Up Jan. 1. Here's Who Pays";
const HERO_IMAGE =
  "/images/editorial/the-lakes-las-vegas-waterfront-homes-aerial.jpg";
const HERO_ALT =
  "Aerial of large waterfront homes with boat docks along a man-made lake at The Lakes in Las Vegas, with mountains at dusk.";

const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  city: "https://www.lasvegasnevada.gov/News/Blog/Detail/sewer-fees-to-increase-effective-jan-1-2027",
  rebate: "https://content.govdelivery.com/accounts/NVLASVEGAS/bulletins/420d50c",
  account: "https://secure3.lasvegasnevada.gov/paysewer/",
  ktnv: "https://ktnv.com/news/las-vegas-sewer-rates-increasing-jan-1-how-much-more-youll-pay-and-who-qualifies-for-a-rebate",
};

const meta: StoryMeta = {
  title: "Las Vegas Sewer Rates 2027: Who Pays the 8.2% Increase | LVINIT",
  headline: TITLE,
  description:
    "City of Las Vegas sewer fees rise 8.2% on January 1, 2027, about $30 a year for a house without a pool. Who pays it, how to check your address, and the senior rebate.",
  path: PATH,
  image: HERO_IMAGE,
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-31",
  dateModified: "2026-12-31",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Las Vegas Sewer Rates 2027", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={extCls} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function LasVegasSewerRates2027Page() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Living in Las Vegas",
        headline: TITLE,
        subheadline:
          "The city is raising sewer fees 8.2%. For a house without a pool, that's $30.06 more a year. Plenty of homes with a Las Vegas address aren't on the city's sewer system, though.",
        image: HERO_IMAGE,
        imageAlt: HERO_ALT,
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "Other costs that come with owning a home here.",
        stories: [
          {
            name: "HOA fees in Las Vegas",
            href: "/guides/hoa-fees-las-vegas-what-to-check",
            category: "Buyer Guide",
            dek: "What to check before you make an offer.",
          },
          {
            name: "SIDs and LIDs",
            href: "/guides/sids-and-lids-las-vegas-home-buyers",
            category: "Buyer Guide",
            dek: "The assessment that's billed apart from your property tax.",
          },
          {
            name: "Closing costs for buyers",
            href: "/guides/closing-costs-las-vegas-buyers",
            category: "Buyer Guide",
            dek: "What you'll pay on top of the down payment.",
          },
        ],
      }}
      ctas={{
        heading: "Trying to figure out what a house here really costs?",
        body: "The mortgage is only part of it. Send me the address you're looking at and I'll help you work out which bills come with it.",
      }}
    >
      <StoryLede
        kicker="Living in Las Vegas"
        lead="If the City of Las Vegas handles your sewer service, your bill goes up on January 1, 2027. The increase is 8.2%. For a single-family home without a pool, the city says that's $7.52 more each quarter, or $30.06 more a year. If you live in Henderson, North Las Vegas or unincorporated Clark County, this isn't your increase."
      />

      <StorySection heading="Does this apply to your house?">
        <p className={pCls}>
          A Las Vegas mailing address won&rsquo;t tell you. Much of what people
          call Las Vegas is outside city limits, in unincorporated Clark County.
          The Clark County Water Reclamation District is a different sewer
          provider, and{" "}
          <Ext href={SRC.ktnv}>KTNV reports</Ext> it isn&rsquo;t part of this
          increase.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Look at who sends your sewer bill. If you can&rsquo;t find one, type
          your street address or parcel number into the{" "}
          <Ext href={SRC.account}>city&rsquo;s sewer account page</Ext>. It
          shows the current balance for city accounts.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Summerlin is a good example of why it&rsquo;s worth checking. Part of
          it is in the city and part is in the county, which we get into in our
          story on the{" "}
          <Link
            href="/guides/summerlin-west-valley-name-change-clark-county"
            className={linkCls}
          >
            &ldquo;West Valley&rdquo; name proposal
          </Link>
          .
        </p>
      </StorySection>

      <StorySection muted heading="Why it's going up 8.2%">
        <p className={pCls}>
          It&rsquo;s two increases added together,{" "}
          <Ext href={SRC.city}>according to the city</Ext>:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>4.2% for inflation, based on a five-year average.</li>
          <li>
            4% that the City Council approved as a yearly increase for 10 years.
            The current rates come from code changes adopted in September 2022.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          Because the 4% is on a 10-year schedule, I wouldn&rsquo;t plan on this
          being the last one. The city says it has budgeted $64.5 million for
          capital projects this fiscal year and $461.4 million for sewer
          improvements over five years.
        </p>
      </StorySection>

      <StorySection heading="If you have a pool, a condo or an apartment">
        <p className={pCls}>
          The $30.06 figure is only for a single-family home with no pool. The
          city&rsquo;s announcement doesn&rsquo;t give dollar amounts for homes
          with pools, condos or apartments, so check your next bill for the
          exact change.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Renters may not see a sewer bill at all. The city keeps every account
          in the legal owner&rsquo;s name. Your lease should say whether any of
          that cost gets passed on to you.
        </p>
      </StorySection>

      <StorySection muted heading="Homeowners 60 and older may get some back">
        <p className={pCls}>
          The city can rebate 20% of the yearly sewer service fee to homeowners
          who qualify. We didn&rsquo;t find dates or income limits for the next
          round, so use the last one as a guide. It covered 2025 bills and{" "}
          <Ext href={SRC.rebate}>closed October 15, 2026</Ext>. To qualify, you
          had to:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>Be 60 or older.</li>
          <li>Own the home, live in it, and be inside city limits.</li>
          <li>
            Have income under $23,475 for one person, or $31,725 for a household
            of two.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          The city raised those limits in July 2026, so you may still see lower
          numbers in other coverage. If you were turned down before then,
          it&rsquo;s worth asking again.
        </p>
        <p className={`mt-5 ${pCls}`}>
          You can&rsquo;t apply online. Last time, you made an appointment at a
          city center and brought photo ID, proof of income, and your bills with
          proof you&rsquo;d paid them. Hang on to your 2026 sewer bills and
          receipts. To ask about the next round, call the Centennial Hills
          Active Adult Center at 702-229-1702 or the East Las Vegas Community
          Center at 702-229-1515.
        </p>
      </StorySection>

      <StorySection heading="Buying or selling a house in the city">
        <p className={pCls}>
          Sewer is easy to miss when you&rsquo;re adding up monthly costs, since
          this one is charged by the quarter. Ask the seller for a recent bill.
          The city says the title company splits any balance or credit on the
          account between buyer and seller when a home sells.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Once it&rsquo;s yours, watch the due date. It&rsquo;s the first day of
          the billing cycle, and the city adds a 15% penalty 15 days later.
        </p>
        <p className={`mt-5 ${pCls}`}>
          If you&rsquo;re building, the one-time fee to connect to the
          city&rsquo;s sewer also goes up 8.2%. That&rsquo;s $265 more per
          &ldquo;equivalent residential unit,&rdquo; and the city counts a
          single-family house as one unit.
        </p>
        <p className={`mt-5 ${pCls}`}>
          New to all this? Our{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          is the place to start.
        </p>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,{" "}
            <Ext href={SRC.city}>sewer fee announcement, Sept. 16, 2026</Ext>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,{" "}
            <Ext href={SRC.rebate}>
              utility tax and sewer rebate release, July 20, 2026
            </Ext>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,{" "}
            <Ext href={SRC.account}>sewer account lookup and billing terms</Ext>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,{" "}
            <Ext href="https://files.lasvegasnevada.gov/building-safety/2025/Sewer_Connection_Fees_2025.pdf">
              sewer connection charges by property type (2025 schedule)
            </Ext>
          </li>
          <li>
            <span className="text-lvinit-black">KTNV</span>,{" "}
            <Ext href={SRC.ktnv}>report on the January increase</Ext>
          </li>
        </ul>
        <p className="mt-5 text-body text-lvinit-warmgray">
          The photo at the top is The Lakes, a neighborhood inside Las Vegas
          city limits.
        </p>
      </StorySection>
    </StoryPage>
  );
}
