import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / HOUSING (VALLEY-WIDE): two proposed BLM direct sales
// of federal land for affordable housing under SNPLMA section 7(b):
// Flamingo & Riley (Clark County, 10 ac) and Silver Desert Estates (City of
// Las Vegas, 15 ac). Built by the LVINIT Daily Publisher (2026-12-09) from the
// Local Radar primary assignment
// LR-BLM-AFFORDABLE-LAND-SALES-FLAMINGO-RILEY-SILVER-DESERT (handoff
// 2026-12-09T02:30Z, i.e. Tue Dec 8 ~6:30 p.m. PT).
//
// FACT DISCIPLINE (all re-read 2026-12-09):
// - BLM press release, Dec. 3, 2026: two proposed direct sales totaling 25
//   acres to Clark County and the City of Las Vegas at $100/acre under SNPLMA;
//   Flamingo & Riley "near West Flamingo Road"; Silver Desert Estates "near
//   Hickam Avenue in northwest Las Vegas"; comments by mail, specify parcel;
//   702-515-5017, blm_nv_lvfo_landtenureteam@blm.gov.
// - Federal Register 2026-23080 (Nov. 12, 2026; govinfo full text): 10-acre
//   parcel, T.21S. R.60E. Sec. 17, to Clark County for the proposed Flamingo &
//   Riley Affordable Housing Development; $1,000 total; comments until
//   Dec. 28, 2026; HUD letter Sept. 30, 2025 confirms 100% of the parcel for
//   low-income families; final Certificate of Occupancy within 5 years of
//   patent or the land may revert / FMV payment; minerals reserved.
// - Federal Register 2026-24524 (Dec. 3, 2026; govinfo full text): 15.00-acre
//   parcel, T.20S. R.59E. Sec. 1, to the City of Las Vegas for the proposed
//   Silver Desert Estates Affordable Housing Project; $1,500 total; comments
//   until Jan. 19, 2027; HUD letter Mar. 13, 2025: all developable land
//   (approx. 10.74 acres) for low-income families; part of the parcel is
//   encumbered by the 215 highway right-of-way; same 5-year reversion idea
//   (authorized for residential occupancy).
// - Both: $100/acre per BLM IM NV-2025-007; formal appraisal still done;
//   low-income = at or below 80% of AMI as set by HUD; mail to BLM Las Vegas
//   Field Office, Assistant Field Manager, Division of Lands, 4701 N. Torrey
//   Pines Dr., Las Vegas, NV 89130.
// - Clark County Welcome Home project guide (PDF, read locally): ~10 acres of
//   vacant land at the NW corner of Flamingo Rd and Riley St, the SE portion
//   of a 37.5-acre parcel (APN 163-17-801-004), ~1,250 ft west of Durango Dr,
//   Spring Valley planning area, 89147; for affordable multi-family RENTAL
//   housing; county offers up to $8M CHF and up to $2M HOME/AAHTF as a loan;
//   neighbors: Heritage Springs Assisted Living/Memory Care and NV HAND
//   Flamingo Pines (east); vacant land (north and west); commercial/office
//   and multifamily across Flamingo (south).
// OMITTED ON PURPOSE (unresolved): developers; unit counts, mix, income tiers
//   below 80% AMI; any construction/opening timeline; Silver Desert Estates
//   exact boundaries beyond "near Hickam Ave" and the 215 right-of-way; any
//   BLM decision (comment periods open); the executive order named in the BLM
//   release (not independently verified); whether the county's developer
//   application is still open.
// IMAGERY: no first-party photo of either parcel exists in the image library
//   or repo, and no morning media was added. Card uses a generated editorial
//   cover; hero is photoless. No image-library usage records apply.
//   node scripts/generate-guide-cover.mjs --slug blm-affordable-housing-land-sales-flamingo-riley-silver-desert-estates \
//     --category "Local Feature" --subject "Affordable Housing Land" \
//     --out blm-affordable-housing-land-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/blm-affordable-housing-land-sales-flamingo-riley-silver-desert-estates";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SRC = {
  blm: "https://www.blm.gov/press-release/blm-advances-las-vegas-valley-affordable-housing-opportunities-support-american",
  frFlamingo: "https://www.federalregister.gov/documents/2026/11/12/2026-23080",
  frSilver: "https://www.federalregister.gov/documents/2026/12/03/2026-24524",
  countyGuide:
    "https://www.clarkcountynv.gov/assets/documents/residents/community_housing_fund/1-project-guide-and-app-instructions-flamingo-riley.pdf",
};

const TITLE =
  "Federal Land for $100 an Acre: The BLM Deals Behind Two Future Affordable Housing Sites in Las Vegas";

const meta: StoryMeta = {
  title: "BLM Land Sales for Affordable Housing: Flamingo & Riley, Silver Desert Estates | LVINIT",
  headline: TITLE,
  description:
    "The BLM proposes selling 25 acres of federal land to Clark County and the City of Las Vegas at $100 an acre for affordable housing: 10 acres at Flamingo and Riley and 15 acres near Hickam Avenue. Where they are, who the housing is for, and how to comment by Dec. 28 and Jan. 19.",
  path: PATH,
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "BLM Affordable Housing Land Sales", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function BlmAffordableHousingLandSalesPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The Bureau of Land Management wants to sell two pieces of federal land, 10 acres at Flamingo Road and Riley Street and 15 acres near Hickam Avenue in northwest Las Vegas, to local governments for $100 an acre. The catch: they have to become affordable housing. Public comments are open now.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on affordable housing and growth around the valley.",
        stories: [
          {
            name: "Casara at West Henderson",
            href: "/guides/casara-west-henderson-affordable-apartments",
            category: "Local Feature",
            dek: "390 income-restricted apartments approved near Inspirada, on former BLM land.",
          },
          {
            name: "Gholson Landing",
            href: "/guides/gholson-landing-affordable-housing-east-las-vegas",
            category: "Local Feature",
            dek: "A finished affordable housing community on the east side, and what's inside.",
          },
          {
            name: "Las Vegas Housing Market",
            href: "/guides/las-vegas-housing-market",
            category: "Homes & Real Estate",
            dek: "The bigger picture on prices, inventory and what it costs to live here.",
          },
        ],
      }}
      ctas={{
        heading: "Trying to figure out where you can afford to live?",
        body:
          "Rent, buy, west side, northwest, east side: the valley works very differently depending on your budget. If you're trying to sort out what's realistic, ask me. I'll give you the straight answer.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Most of the land around Las Vegas belongs to the federal government, and that's a big reason land here costs what it does. But there's a little-known rule that lets the Bureau of Land Management sell some of it to local governments for almost nothing, as long as it becomes affordable housing. Two of those deals are on the table right now: 10 acres at Flamingo Road and Riley Street for $1,000, and 15 acres near Hickam Avenue in northwest Las Vegas for $1,500. Here's where they are, who the housing would be for, what's still unknown, and how to comment."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> two proposed
            direct sales of federal land, about 25 acres total, from the BLM to
            Clark County and the City of Las Vegas for affordable housing.
          </li>
          <li>
            <span className="text-lvinit-black">Price:</span> $100 an acre.
            That&rsquo;s $1,000 for the 10-acre Flamingo &amp; Riley site and
            $1,500 for the 15-acre Silver Desert Estates site.
          </li>
          <li>
            <span className="text-lvinit-black">Who it&rsquo;s for:</span>{" "}
            households earning no more than 80% of the area median income, as
            set each year by HUD.
          </li>
          <li>
            <span className="text-lvinit-black">Status:</span> proposed. The
            BLM hasn&rsquo;t made a final decision, no developer has been
            publicly named for either site, and there&rsquo;s no construction
            date.
          </li>
          <li>
            <span className="text-lvinit-black">Your say:</span> written
            comments are due Dec. 28, 2026 for Flamingo &amp; Riley and
            Jan. 19, 2027 for Silver Desert Estates.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Why federal land sells for $100 an acre here">
        <p className="text-body-lg text-lvinit-warmgray">
          The Las Vegas Valley is boxed in by federal land, and the Southern
          Nevada Public Land Management Act (SNPLMA) is the law that controls
          how the BLM releases it. Much of the land it releases goes out
          through public auctions at market prices. But section 7(b) of the law carves out a different path:
          the BLM can sell land to a local government below market value if
          it&rsquo;s used for affordable housing, after consulting with HUD.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The price for these two parcels comes from a BLM policy that sets a
          nominal $100 per acre for nominations received in fiscal year 2025.
          The BLM will still have the land formally appraised so there&rsquo;s
          a record of its fair market value, but the appraisal doesn&rsquo;t
          change what the county and city pay.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          There are strings attached. Per the{" "}
          <a href={SRC.frFlamingo} className={extCls} target="_blank" rel="noopener noreferrer">
            Federal Register notices
          </a>
          , the land can only be used for affordable housing. If housing
          isn&rsquo;t built and ready to live in within five years of the
          land transfer, the federal government can take the land back or
          require payment of its fair market value at that time. The United
          States also keeps the mineral rights.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Cheap land doesn&rsquo;t mean cheap buildings. Construction,
          infrastructure and financing still cost real money, which is why
          these projects usually stack the land deal with tax credits and
          public loans. But land is one of the biggest pieces of the puzzle in
          a valley where it&rsquo;s this constrained.
        </p>
      </StorySection>

      <StorySection heading="Site 1: Flamingo & Riley (west valley)">
        <p className="text-body-lg text-lvinit-warmgray">
          The first parcel is 10 acres going to Clark County for what the BLM
          calls the proposed Flamingo &amp; Riley Affordable Housing
          Development. According to the{" "}
          <a href={SRC.countyGuide} className={extCls} target="_blank" rel="noopener noreferrer">
            county&rsquo;s project guide
          </a>
          , it&rsquo;s vacant, mostly flat land at the northwest corner of
          Flamingo Road and Riley Street, about 1,250 feet west of Durango
          Drive in the Spring Valley area (ZIP code 89147). It&rsquo;s the
          southeast corner of a larger 37.5-acre federal parcel.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Here&rsquo;s what&rsquo;s around it, per the county:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">East:</span> Heritage Springs
            Assisted Living/Memory Care and NV HAND&rsquo;s Flamingo Pines.
          </li>
          <li>
            <span className="text-lvinit-black">South, across
            Flamingo:</span> commercial and office buildings and apartments.
          </li>
          <li>
            <span className="text-lvinit-black">North and west:</span> more
            vacant land, with single-family homes farther north.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The county is planning affordable multi-family{" "}
          <span className="text-lvinit-black">rental</span> housing here, not
          homes for sale. It went looking for a developer through its Welcome
          Home program, offering the land plus up to $8 million from its
          Community Housing Fund and up to $2 million in HOME/AAHTF money as a
          loan. In HUD&rsquo;s Sept. 30, 2025 consultation letter, cited in the
          federal notice, HUD confirmed the entire parcel would serve
          low-income households.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you know this stretch of Flamingo, it&rsquo;s the same corridor as
          the{" "}
          <Link
            href="/guides/west-flamingo-senior-center-expansion-spring-valley-las-vegas"
            className={linkCls}
          >
            West Flamingo Senior Center
          </Link>{" "}
          a few miles east. It&rsquo;s on the west side of Spring Valley,
          close to{" "}
          <Link href="/neighborhoods/southwest-las-vegas" className={linkCls}>
            the southwest valley
          </Link>
          .
        </p>
      </StorySection>

      <StorySection muted heading="Site 2: Silver Desert Estates (northwest Las Vegas)">
        <p className="text-body-lg text-lvinit-warmgray">
          The second parcel is 15 acres going to the City of Las Vegas for the
          proposed Silver Desert Estates Affordable Housing Project. The BLM
          places it near Hickam Avenue in northwest Las Vegas.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Not all 15 acres can be built on. The{" "}
          <a href={SRC.frSilver} className={extCls} target="_blank" rel="noopener noreferrer">
            federal notice
          </a>{" "}
          says part of the parcel is taken up by the 215 highway right-of-way.
          In a March 13, 2025 letter, HUD confirmed that all of the developable
          land, about 10.74 acres, would serve low-income households.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The city hasn&rsquo;t published a site plan, a developer or a
          housing type for Silver Desert Estates in anything I could find, so
          I&rsquo;m not going to guess whether it&rsquo;s apartments,
          townhomes or something else. The northwest valley is where a lot of
          the area&rsquo;s new-home growth has gone (see{" "}
          <Link href="/guides/monument-hills-northwest-las-vegas" className={linkCls}>
            Monument Hills
          </Link>
          , another big piece of land the BLM sold to the city), and this would add
          income-restricted housing to that mix.
        </p>
      </StorySection>

      <StorySection heading="Who would qualify">
        <p className="text-body-lg text-lvinit-warmgray">
          The federal standard for both sites is households earning no more
          than 80% of the area median income, which HUD sets every year based
          on household size. That covers a lot of working households in
          Southern Nevada, not just people in deep financial hardship.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          What isn&rsquo;t known yet is the detail that matters most to a
          renter: how many units each site will have, the mix of unit sizes,
          and whether some units will be set aside for lower income levels
          below that 80% line. Those get decided once developers and financing
          are in place. Nobody is taking applications for these homes, because
          they don&rsquo;t exist yet. If you need housing help now, Clark
          County Social Services is at (702) 455-4270.
        </p>
      </StorySection>

      <StorySection muted heading="What it means if you live nearby">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The empty land is spoken
            for.</span> If you&rsquo;ve wondered what happens to the open desert
            at Flamingo and Riley, the county&rsquo;s plan is income-restricted
            apartments.
          </li>
          <li>
            <span className="text-lvinit-black">Nothing breaks ground
            soon.</span> The land sale has to close first, then design,
            financing and zoning. The five-year clock in the federal deal is the
            outside limit, not a schedule.
          </li>
          <li>
            <span className="text-lvinit-black">This is your earliest chance
            to weigh in.</span> The federal comment period is about the land
            sale itself. Site plans and zoning will come later through the
            county and city.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you&rsquo;re new here and trying to understand why housing costs
          what it does, our{" "}
          <Link href="/guides/las-vegas-housing-market" className={linkCls}>
            Las Vegas housing market guide
          </Link>{" "}
          and the{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          are good places to start. For what a finished project looks like, see{" "}
          <Link href="/guides/gholson-landing-affordable-housing-east-las-vegas" className={linkCls}>
            Gholson Landing
          </Link>{" "}
          on the east side and{" "}
          <Link href="/guides/patriot-housing-lv-sunrise-manor-veteran-housing" className={linkCls}>
            Patriot Housing LV
          </Link>{" "}
          in Sunrise Manor.
        </p>
      </StorySection>

      <StorySection heading="How to comment">
        <p className="text-body-lg text-lvinit-warmgray">
          The deadlines are different for each site:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Flamingo &amp; Riley:</span>{" "}
            by Dec. 28, 2026.
          </li>
          <li>
            <span className="text-lvinit-black">Silver Desert Estates:</span>{" "}
            by Jan. 19, 2027.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Mail written comments to: BLM Las Vegas Field Office, Attn:
          Assistant Field Manager, Division of Lands, 4701 North Torrey Pines
          Drive, Las Vegas, NV 89130. Say which project your comment is about.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Questions go to the BLM Las Vegas Field Office lands team at (702)
          515-5017 or{" "}
          <a href="mailto:blm_nv_lvfo_landtenureteam@blm.gov" className={extCls}>
            blm_nv_lvfo_landtenureteam@blm.gov
          </a>
          . Per the notices, you can review the parcel files at the field office
          by appointment, Monday through Friday, 8 a.m. to 4 p.m.
        </p>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Developers.</span> None has been
            publicly named for either site in the sources I read.
          </li>
          <li>
            <span className="text-lvinit-black">Unit counts and rents.</span>{" "}
            Not published.
          </li>
          <li>
            <span className="text-lvinit-black">Timeline.</span> No
            construction or opening dates exist yet.
          </li>
          <li>
            <span className="text-lvinit-black">Exact Silver Desert Estates
            boundaries.</span> The public sources only say near Hickam Avenue,
            with part of the parcel in the 215 right-of-way.
          </li>
          <li>
            <span className="text-lvinit-black">The final decision.</span> The
            BLM decides after the comment periods close.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Bureau of Land Management</span>,
            press release on the two proposed affordable housing land sales,
            Dec. 3, 2026.{" "}
            <a href={SRC.blm} className={extCls} target="_blank" rel="noopener noreferrer">
              blm.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Federal Register</span>, Notice
            of Realty Action: proposed direct sale of public land for the
            Flamingo &amp; Riley Affordable Housing Development, Clark County
            (Doc. 2026-23080, Nov. 12, 2026).{" "}
            <a href={SRC.frFlamingo} className={extCls} target="_blank" rel="noopener noreferrer">
              federalregister.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Federal Register</span>, Notice
            of Realty Action: proposed direct sale of public land for the Silver
            Desert Estates Affordable Housing Project, City of Las Vegas (Doc.
            2026-24524, Dec. 3, 2026).{" "}
            <a href={SRC.frSilver} className={extCls} target="_blank" rel="noopener noreferrer">
              federalregister.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County Community Housing
            Office</span>, Welcome Home program guide and application
            instructions, Flamingo &amp; Riley.{" "}
            <a href={SRC.countyGuide} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
