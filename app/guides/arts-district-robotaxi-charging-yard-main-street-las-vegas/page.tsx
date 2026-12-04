import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / DOWNTOWN ARTS DISTRICT — Las Vegas City Council
// upholds approval of a gated EV charging yard for passenger fleet vehicles
// (reported as a robotaxi yard) between Main St and Commerce St, about 345 ft
// north of Charleston Blvd (case 26-0382-SDR1, Dec. 2, 2026).
// Built by the LVINIT Daily Publisher (2026-12-04) from Local Radar primary
// assignment LR-ARTS-DISTRICT-ROBOTAXI-CHARGING-YARD (handoff
// 2026-12-04T02:00Z).
//
// FACT DISCIPLINE (all read 2026-12-04):
// - PRIMARY: City of Las Vegas City Council Action Minutes, Dec. 2, 2026,
//   item 66: Council Review of PC approval; applicant/owner Storybook Retail,
//   LLC; "proposed service vehicle storage facility"; 1.09 acres, east side of
//   Commerce St ~345 ft north of Charleston; C-M; Ward 3; PC 6-1-0 and staff
//   recommended approval; Diaz motion approved 7-0 with added conditions:
//   public art agreement up to $200,000 along Main St (panel incl. Ward 3 Arts
//   Commissioner; city owns/installs/maintains); one-year noise review after
//   business license; use limited to EV charging for passenger vehicles used
//   for passenger transport off site; landscape lighting by the Main St fence;
//   5-ft meandering paver walkway in the 10-ft path by the NV Energy
//   substation; security cameras; 8-ft wrought-iron or comparable fence with
//   14 decorative panels ~20 ft apart on Main St; no repair/servicing except
//   computer diagnostics, firmware updates and cleaning; no storage of goods.
// - PRIMARY: Staff report / agenda memo for the Dec. 2 meeting: 50 spaces
//   (3 ADA), 47 under 13-ft canopies; 23 dual-port + 4 single-port chargers;
//   672 sq ft one-story operations building (20 ft tall), 96 sq ft storage
//   building, two ~49 sq ft guard shacks on Commerce; 24-hour gated access;
//   one-way in from north Commerce driveway, out the south; no access to or
//   from Main St; not open to the public; no retail; no traffic projections
//   provided; buildings on Commerce because nothing can sit under the power
//   lines; most mechanical equipment along the east line near Main St;
//   approval void after two years unless exercised; Traffic Impact Analysis
//   required before permits.
// - SUPPORTING (attributed): Fox5, Dec. 1 and Dec. 3, 2026: reported as a
//   robotaxi service yard; about 30 minutes of public opposition; Taverna
//   Costera across the street and That Chapel Downtown next door opposed;
//   no timeline announced.
// OMITTED ON PURPOSE (unresolved): the operator (city record names none; do
//   not name Zoox, Motional or Waymo), Voltera Power's role, construction
//   start/opening dates, a street address, condition numbering beyond what's
//   needed. Fox5's "repaired" wording is NOT used: the final conditions bar
//   repairs.
// IMAGERY: hero = Mikey's July 2026 Main Street sidewalk photo
//   (/images/features/downtown-arts-district-main-street-shops.webp),
//   previously used INLINE only on /neighborhoods/downtown-arts-district, so
//   hero-eligible. It is NEIGHBORHOOD CONTEXT: it does not show the approved
//   lot, and the article says so. Not in the indexed image library, so no
//   library usage record exists for it.
// FIRST-HAND: LVINIT has NOT photographed the lot itself yet; the article
//   says so.
// ---------------------------------------------------------------------------

const PATH = "/guides/arts-district-robotaxi-charging-yard-main-street-las-vegas";
const HERO_IMG = "/images/features/downtown-arts-district-main-street-shops.webp";
const HERO_ALT =
  "Shaded Main Street sidewalk in the Las Vegas Arts District with pedestrians, parked cars, string lights and the pink Koolsville Tattoo storefront. Neighborhood context, not the approved charging-yard site.";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const TITLE =
  "A Robotaxi Charging Yard Is Coming to Main Street in the Arts District. Here's What Las Vegas Approved";

const meta: StoryMeta = {
  title: "Arts District Robotaxi Charging Yard on Main Street, Approved | LVINIT",
  headline: TITLE,
  description:
    "The Las Vegas City Council voted 7-0 on Dec. 2 to allow a gated, 24-hour EV charging lot for passenger fleet vehicles between Main and Commerce, just north of Charleston. What's planned, what the city required, and what's still unknown.",
  path: PATH,
  image: HERO_IMG,
  imageWidth: 1600,
  imageHeight: 1067,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Arts District Robotaxi Charging Yard", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function ArtsDistrictRobotaxiChargingYardPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "A vacant 1.09-acre lot just north of Charleston is approved to become a gated, 24-hour charging yard for passenger fleet cars, reported as robotaxis. The city attached art money, fencing rules and a no-repairs condition. It still hasn't said who the operator is.",
        image: HERO_IMG,
        imageAlt: HERO_ALT,
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on the Arts District and the robotaxi build-out.",
        stories: [
          {
            name: "The Downtown Arts District",
            href: "/neighborhoods/downtown-arts-district",
            category: "Neighborhoods",
            dek: "A local's guide to what the 18b Arts District is actually like to live in and spend time in.",
          },
          {
            name: "Driverless Ubers Are Now Live in Las Vegas",
            href: "/guides/driverless-uber-las-vegas-motional-robotaxi",
            category: "Local Feature",
            dek: "How robotaxi matching on Uber works, and how to opt in or say no.",
          },
          {
            name: "The Third Street Arts Campus",
            href: "/guides/third-street-arts-campus-downtown-las-vegas",
            category: "Local Feature",
            dek: "The other big Downtown arts project, and what it's meant to add.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about Downtown?",
        body:
          "If you're weighing the Arts District as a place to live or open something, ask me what's actually changing block by block. I'll give you the honest version.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="The empty lot on Main Street just north of Charleston, the one between the NV Energy substation and the chapel, is going to become a charging yard for driverless ride-hail cars. On Dec. 2, the Las Vegas City Council voted 7-0 to uphold the Planning Commission's approval of a gated, 24-hour EV charging lot there, over loud objections from Arts District business owners. Here's what was approved, what the Council made the developer agree to, and what nobody has said yet."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> a gated, fenced
            lot for charging private electric fleet vehicles. The city calls it
            a &ldquo;service vehicle storage facility.&rdquo; Fox5 and the
            Review-Journal report it as a robotaxi yard.
          </li>
          <li>
            <span className="text-lvinit-black">Where:</span> 1.09 acres
            between Main Street and Commerce Street, about 345 feet north of
            Charleston Boulevard, in the 18b Arts District (Ward 3).
          </li>
          <li>
            <span className="text-lvinit-black">Who applied:</span> Storybook
            Retail, LLC, listed as both applicant and owner. The city record
            doesn&rsquo;t name the company whose cars will use it.
          </li>
          <li>
            <span className="text-lvinit-black">The vote:</span> Planning
            Commission approved it 6-1 in October. City Council reviewed it and
            approved it 7-0 on Dec. 2, 2026, with added conditions.
          </li>
          <li>
            <span className="text-lvinit-black">When:</span> no construction
            or opening date has been announced.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What's actually going on the lot">
        <p className="text-body-lg text-lvinit-warmgray">
          From the city staff report, here&rsquo;s the plan:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">50 parking spaces</span>,
            including three ADA spaces. 47 of them sit under 13-foot canopies.
          </li>
          <li>
            <span className="text-lvinit-black">27 chargers</span>: 23
            dual-port and four single-port.
          </li>
          <li>
            <span className="text-lvinit-black">A small operations
            building</span> (672 square feet, one story, about 20 feet tall)
            with security and work areas, storage rooms and restrooms, plus a
            96-square-foot storage building and two guard shacks of about 49
            square feet each.
          </li>
          <li>
            <span className="text-lvinit-black">All the buildings face
            Commerce Street</span>, not Main. Overhead power lines run along
            Commerce, and nothing can be built under them, so the buildings had
            to be set back and the city waived its usual downtown rule that
            fronts line up with the sidewalk.
          </li>
          <li>
            <span className="text-lvinit-black">Cars come and go on
            Commerce only.</span> One way in from a north driveway, one way out
            the south driveway. No access to or from Main Street.
          </li>
          <li>
            <span className="text-lvinit-black">Open 24 hours, closed to
            the public.</span> Fleet cars get automatic gate entry, and staff
            in the guard shacks monitor access. There&rsquo;s no retail.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          So what does Main Street get? A fence line, landscaping and, per the
          staff report, most of the site&rsquo;s mechanical equipment, which is
          planned along the east property line near Main.
        </p>
      </StorySection>

      <StorySection heading="What the City Council added">
        <p className="text-body-lg text-lvinit-warmgray">
          Councilwoman Olivia Diaz, who represents the area, made the motion
          to approve with changes. The final conditions, from the Dec. 2
          action minutes:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Public art money.</span> The
            developer has to fund city-commissioned art along Main Street next
            to the site or nearby, up to $200,000, paid before building
            permits for the main structure. A city panel that includes the
            Ward 3 Arts Commissioner vets the art, and the city installs and
            maintains it.
          </li>
          <li>
            <span className="text-lvinit-black">Charging only.</span> The use
            is limited to EV charging for passenger vehicles used for
            passenger transport off site.
          </li>
          <li>
            <span className="text-lvinit-black">No repair shop.</span> No
            repairing or servicing vehicles, except computer diagnostics,
            firmware updates and cleaning. No storing goods or merchandise.
          </li>
          <li>
            <span className="text-lvinit-black">A see-through fence, not a
            wall.</span> An eight-foot wrought-iron (or comparable) fence
            around the site, with 14 decorative panels about 20 feet apart on
            the Main Street side, plus landscape lighting along that fence.
          </li>
          <li>
            <span className="text-lvinit-black">A walkway by the
            substation.</span> A five-foot meandering paver path in the
            10-foot strip between the site and the NV Energy substation to the
            north.
          </li>
          <li>
            <span className="text-lvinit-black">Security cameras</span>,
            including angles covering that strip by the substation.
          </li>
          <li>
            <span className="text-lvinit-black">A noise check.</span> The
            city will review noise from on-site charging one year after the
            business license is issued.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Some early coverage described cars being repaired on site and a
          wall along Main. The final conditions say otherwise: no repairs
          beyond diagnostics, software and cleaning, and fencing instead of a
          solid wall.
        </p>
      </StorySection>

      <StorySection muted heading="Why the neighbors fought it">
        <p className="text-body-lg text-lvinit-warmgray">
          The site&rsquo;s zoning, C-M (commercial/industrial), already allows
          this kind of use, which is a big reason city staff recommended
          approval. Staff called it a light-intensity use that fits next to
          a substation and other commercial and industrial properties.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The people who work on that block see it differently. According to
          Fox5, business owners, landlords and developers packed City Hall,
          and the Council heard about 30 minutes of public opposition before
          voting. The owner of Taverna Costera, across the street, and That
          Chapel Downtown, next door, both opposed it. Their argument, in
          short: Main Street has spent years becoming one of the few places in
          the valley built for walking, and a fenced lot with no storefront
          and no customers is a dead spot on a street that runs on foot
          traffic. Many said they only heard about the project days before the
          vote.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The Council&rsquo;s added conditions (art money, an open fence,
          lighting, a walkway, cameras) read as an attempt to soften exactly
          those concerns. Whether that&rsquo;s enough is the open question.
        </p>
      </StorySection>

      <StorySection heading="What this means if you live, work or hang out here">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">It&rsquo;s the robotaxi
            build-out showing up on the ground.</span> The same week this was
            approved,{" "}
            <Link href="/guides/driverless-uber-las-vegas-motional-robotaxi" className={linkCls}>
              Motional robotaxis on Uber went fully driverless in Las Vegas
            </Link>
            . Driverless fleets need somewhere to charge and get cleaned, and
            this one is landing in a neighborhood a lot of locals actually
            walk.
          </li>
          <li>
            <span className="text-lvinit-black">The empty lot isn&rsquo;t
            becoming shops.</span> People on the block had hoped for
            restaurants, retail or parking there. That&rsquo;s off the table
            for as long as this use is there.
          </li>
          <li>
            <span className="text-lvinit-black">No fleet driveways on
            Main.</span> The plans put every entrance and exit on Commerce.
            No traffic projections were submitted, though. The developer still has
            to get a traffic study approved before permits, including proof
            that gate queues won&rsquo;t back up into the street.
          </li>
          <li>
            <span className="text-lvinit-black">Watch for the art.</span> Up
            to $200,000 in public art along that stretch of Main is now a
            condition of the project. When the city opens that process,
            it&rsquo;s a real chance for the neighborhood to shape what the
            block looks like.
          </li>
          <li>
            <span className="text-lvinit-black">It isn&rsquo;t built
            yet.</span> The approval lapses after two years if it isn&rsquo;t
            used, and the lots still have to be legally combined before
            permits. If you&rsquo;re looking at the{" "}
            <Link href="/neighborhoods/downtown-arts-district" className={linkCls}>
              Arts District
            </Link>{" "}
            as a place to live or open a business, this is one to keep an eye
            on rather than panic about.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Whose cars.</span> The city
            record describes private electric fleet vehicles for passenger
            transport and doesn&rsquo;t name an operator. News reports call it
            a robotaxi yard; I&rsquo;m not going to guess which company.
          </li>
          <li>
            <span className="text-lvinit-black">A timeline.</span> No
            construction start or opening date has been published.
          </li>
          <li>
            <span className="text-lvinit-black">A street address.</span> The
            city describes the site by cross streets only.
          </li>
          <li>
            <span className="text-lvinit-black">Photos of the lot.</span> I
            haven&rsquo;t shot the site for LVINIT yet. The photo at the top is
            mine, from Main Street in the Arts District this summer, used for
            neighborhood context. It doesn&rsquo;t show the approved lot.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>, City
            Council Action Minutes, Dec. 2, 2026, item 66 (26-0382-SDR1).{" "}
            <a
              href="https://lasvegas.primegov.com/Public/CompiledDocument?meetingTemplateId=43498&compileOutputType=1"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Community Development agenda memo and staff report, 26-0382-SDR1,
            Dec. 2, 2026 City Council meeting.{" "}
            <a
              href="https://lasvegas.primegov.com/api/compilemeetingattachmenthistory/historyattachment/?historyId=90b346f3-648e-4436-9ad2-3e2879802abb"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;City
            Council approves Arts District robotaxi service yard despite
            business owner opposition,&rdquo; Dec. 3, 2026.{" "}
            <a
              href="https://www.fox5vegas.com/2026/12/03/city-council-approves-arts-district-robotaxi-service-yard-despite-business-owner-opposition/"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              fox5vegas.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
