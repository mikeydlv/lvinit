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
// GROWTH & DEVELOPMENT — Northwest Regional Park (working name), 147 acres at
// Log Cabin Way and El Capitan Way, northwest Las Vegas (Kyle Canyon area).
// Built by the LVINIT Daily Publisher (2026-12-01) from Local Radar primary
// assignment LR-NORTHWEST-REGIONAL-PARK-LOG-CABIN-EL-CAPITAN (run 39).
//
// FACT DISCIPLINE (all read 2026-12-01):
// - PRIMARY: City of Las Vegas Planning Commission action minutes, Nov. 10,
//   2026 (PrimeGov 62417), item 26 / 26-0422: 147.00 acres, NW corner of Log
//   Cabin Way and El Capitan Way, Ward 6; 26a GPA, 26b rezoning R-E to C-V,
//   26c SDR for a proposed regional park; approved 7-0 (motion by Jennifer
//   Taylor) with added conditions: amphitheater closes 9 p.m. nightly; a log
//   post and cable fence around Phase 1A.
// - PRIMARY: Nov. 10 PC packet staff report (PrimeGov 62412, packet pp.
//   1015-1029): C.C. 12/16/2026; Kyle Canyon Special Area Plan names the site
//   for a CCSD campus and a regional park (PF portion = anticipated CCSD
//   campus); Phase 1 amenities (dog park, amphitheater, water play areas,
//   playground, "camp tents", shaded areas, maintenance building); 268 parking
//   spaces incl. 9 accessible vs 166 required; Phase 1 = 14.35 acres (parking
//   table); amphitheater max 20 ft; equestrian trail on El Capitan, shared-use
//   trail on Log Cabin, Phase 1 at the SE corner; homes W/E/S, undeveloped N;
//   BLM lease memorandum 05/07/26; abeyance 10/13/26; neighborhood meeting
//   09/30/26 at Centennial Hills YMCA (20 residents; 300-person amphitheater,
//   real grass, down-lit lot, not fenced when closed, future school site,
//   federally funded, park staff + city marshals, Phase 1 done by 2029,
//   future phases tentatively sports fields and subject to change, Rocky Ave
//   through future phases); 606 notices, 2 protests, 1 approval; traffic
//   figures (Log Cabin ~1-2% of capacity, El Capitan ~6%, Skye Canyon Park Dr
//   ~66%); conditions 9 and 15 (half-street work, possible right-turn lane and
//   future-signal conduit, pedestrian access plan).
// - BLM announcement, Feb. 27, 2026: city proposes to lease then convey 122
//   acres for a community park (sports fields, trails, restrooms, parking);
//   bounded W by planned Skye Canyon Park Dr extension, N by future Moccasin
//   Rd; comment period closed April 16, 2026.
// - Fox5, March 4, 2026: Council picked Carpenter Sellers Del Gatto Architects
//   to design Phase 1; park honors the Las Vegas & Tonopah Railroad (1907).
// OMITTED ON PURPOSE: budget/grant name, construction start, any opening date
//   beyond the city's "by 2029" answer, school type/timing, a final park name,
//   the 382-seat figure in the parking table (conflicts with the 300 the city
//   gave neighbors; neither is presented as a firm capacity), Fox5's 18-acre
//   Phase 1 figure (explained, not used).
// UPDATE 2026-12-21 (Local Radar primary, LR run for Dec. 21): City Council
//   approved 39a-39c (26-0422 GPA1, ZON1, SDR1) 7-0 on Dec. 16, subject to
//   conditions, motion by Nancy Brune. PRIMARY: Council action minutes
//   (PrimeGov 63063), read. News 3, Dec. 17 (read): about 18 months of
//   construction, Phase 1 anticipated for 2029. The minutes don't restate the
//   conditions, so the page doesn't say which ones Council kept.
// IMAGERY: LVINIT drone stills from Monument Hills and Sunstone, elsewhere in
//   the northwest valley. NONE show the park site; captions say so.
// ---------------------------------------------------------------------------

const PATH = "/guides/northwest-regional-park-log-cabin-el-capitan-las-vegas";
const HERO_IMG =
  "/images/editorial/monument-hills-new-homes-aerial-desert-mountains.jpg";
const HERO_ALT =
  "Aerial of new single-story homes with solar panels bordering open desert in northwest Las Vegas, with a mountain range on the horizon.";
const INLINE_IMG_1 =
  "/images/editorial/sunstone-model-homes-aerial-mountain-backdrop.jpg";
const INLINE_ALT_1 =
  "Aerial of two-story model homes with landscaped backyards in Sunstone, with graded lots and desert mountains behind.";
const INLINE_IMG_2 =
  "/images/editorial/monument-hills-construction-grading-aerial-mountains.jpg";
const INLINE_ALT_2 =
  "Excavators grading desert land beside a highway in northwest Las Vegas, with new homes and mountains in the distance.";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const TITLE =
  "City Council Approves a 147-Acre Regional Park for Northwest Las Vegas: What's Coming to Log Cabin and El Capitan";

const meta: StoryMeta = {
  title: "Northwest Regional Park at Log Cabin and El Capitan: What's Planned | LVINIT",
  headline: TITLE,
  description:
    "A regional park is coming to 147 acres at Log Cabin Way and El Capitan Way. City Council approved it 7-0 on Dec. 16. What Phase 1 includes and what still isn't settled.",
  path: PATH,
  image: HERO_IMG,
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-01",
  dateModified: "2026-12-21",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Northwest Regional Park", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function NorthwestRegionalParkPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "A dog park, an amphitheater, water play and a playground come first. City Council approved the plan 7-0 on Dec. 16.",
        image: HERO_IMG,
        imageAlt: HERO_ALT,
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on how the northwest valley is filling in.",
        stories: [
          {
            name: "A Police Substation and Park at Hualapai and Grand Teton",
            href: "/guides/hualapai-grand-teton-police-substation-park-northwest-las-vegas",
            category: "Growth & Development",
            dek: "The other city park-and-services project going up in the northwest.",
          },
          {
            name: "The Iron Mountain Road Extension",
            href: "/guides/iron-mountain-road-extension-decatur-closure-northwest-las-vegas",
            category: "Growth & Development",
            dek: "How the road network up here is catching up with the homes.",
          },
          {
            name: "Mountain's Edge Regional Park, Phase II",
            href: "/guides/mountains-edge-recreation-center-regional-park-phase-ii-southwest-las-vegas",
            category: "Growth & Development",
            dek: "What a regional park looks like as it grows over the years, on the other side of the valley.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about the northwest?",
        body:
          "Tell me how you'd actually use the area, parks, commute, schools, and I'll give you an honest read on whether it fits.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you've driven out Log Cabin Way or El Capitan Way and wondered what happens to the big stretch of open desert at their corner, the City of Las Vegas has an answer: a regional park. On Nov. 10, the city's Planning Commission voted 7-0 to approve the land-use changes and the first-phase site plan. City Council followed on Dec. 16 with its own 7-0 vote, so the zoning and the Phase 1 plan are now approved. Construction hasn't been scheduled."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> a city regional
            park. &ldquo;Northwest Regional Park&rdquo; is the working name in
            city and federal documents; I haven&rsquo;t seen a final name.
          </li>
          <li>
            <span className="text-lvinit-black">Where:</span> the northwest
            corner of Log Cabin Way and El Capitan Way, in the Kyle Canyon
            area of northwest Las Vegas (Ward 6). The land is federal Bureau
            of Land Management land the city is leasing.
          </li>
          <li>
            <span className="text-lvinit-black">How big:</span> the city&rsquo;s
            application covers 147 acres, which includes land set aside for a
            future school. Phase 1 is about 14 acres at the southeast corner.
          </li>
          <li>
            <span className="text-lvinit-black">Phase 1:</span> a dog park, an
            amphitheater, water play areas, a playground, shaded areas and
            what the plans call &ldquo;camp tents,&rdquo; plus 268 parking
            spaces and a maintenance building.
          </li>
          <li>
            <span className="text-lvinit-black">Status:</span> Planning
            Commission approved it 7-0 on Nov. 10, 2026, and City Council
            approved it 7-0 on Dec. 16, 2026, subject to conditions.
          </li>
          <li>
            <span className="text-lvinit-black">Timing:</span> no construction
            start has been announced. News 3 reports construction should take
            about 18 months, with Phase 1 anticipated for 2029.
          </li>
        </ul>
      </StorySection>

      <StoryGallery
        columns={1}
        images={[
          {
            src: INLINE_IMG_1,
            alt: INLINE_ALT_1,
            label: "The growth area",
            caption:
              "LVINIT drone still of new model homes at Sunstone, elsewhere in the northwest valley. It shows the kind of growth around this part of town, not the park site.",
          },
        ]}
      />

      <StorySection muted heading="What Phase 1 actually includes">
        <p className="text-body-lg text-lvinit-warmgray">
          Only the first phase is on the table right now. According to the
          city&rsquo;s staff report, the Phase 1 site plan shows a dog park, an
          amphitheater, water play areas, a playground, shaded areas and
          &ldquo;camp tents,&rdquo; along with a maintenance building. The
          parking lot has 268 spaces, 9 of them accessible, which is more than
          the 166 the code requires. The amphitheater tops out at 20 feet
          tall.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          A few details came out of the neighborhood meeting the city held on
          Sept. 30 at the Centennial Hills YMCA, as summarized in the staff
          report. The city told about 20 residents the grass would be real
          grass, not turf, the parking lot lights would be down-lit, and the
          amphitheater would hold about 300 people. The documents don&rsquo;t
          explain what the &ldquo;camp tents&rdquo; are, so I&rsquo;m not
          going to guess. Nothing I read describes overnight camping.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Phase 1 sits at the southeast corner, right where two planned trails
          meet: an equestrian trail along the west side of El Capitan Way and a
          shared-use trail along the north side of Log Cabin Way. The plans
          show a 30-foot-wide trail corridor with a 10-foot sidewalk and a
          10-foot equestrian path.
        </p>
      </StorySection>

      <StorySection heading="What Planning Commission added">
        <p className="text-body-lg text-lvinit-warmgray">
          On Nov. 10, the commission approved all three requests, a general plan
          amendment, a rezoning to C-V (Civic), and the site plan, and added
          two conditions that speak directly to what neighbors raised:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>The amphitheater has to close at 9 p.m. every night.</li>
          <li>
            A log-post-and-cable fence goes around Phase 1A. At the September
            meeting, the city had said the park wouldn&rsquo;t be fenced when
            closed, and some residents pushed back on that.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The city mailed 606 notices and received 2 protests and 1 letter of
          support, according to the staff report. The item was held once, on
          Oct. 13, before the Nov. 10 vote. Council&rsquo;s minutes say it
          approved the project subject to conditions, but they don&rsquo;t
          list them.
        </p>
      </StorySection>

      <StorySection muted heading="Why it's 147 acres in one place and 122 in another">
        <p className="text-body-lg text-lvinit-warmgray">
          You&rsquo;ll see different numbers depending on the source. The
          city&rsquo;s land-use application covers 147 acres, and part of that
          is being redesignated as Public Facility for an anticipated Clark
          County School District campus. The city told neighbors that piece
          would be a future school site. I haven&rsquo;t seen anything
          confirming what kind of school or when.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Back in February, the BLM announced the city&rsquo;s proposal to
          lease and then take ownership of 122 acres there for a community
          park with sports fields, trails, restrooms and parking, bounded on
          the west by the planned extension of Skye Canyon Park Drive and on
          the north by the future Moccasin Road. A lease memorandum between
          the BLM and the city was signed in May, per the staff report.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Phase 1 is listed at 14.35 acres in the city&rsquo;s parking
          calculations. A Fox5 report from March put the first phase at 18
          acres; I&rsquo;m going with the city&rsquo;s current plans.
        </p>
      </StorySection>

      <StoryGallery
        columns={1}
        images={[
          {
            src: INLINE_IMG_2,
            alt: INLINE_ALT_2,
            label: "Still filling in",
            caption:
              "LVINIT drone still of grading near Monument Hills in the northwest valley. Context for how quickly this side of town is building out; it is not the park site.",
          },
        ]}
      />

      <StorySection heading="Why this matters for the northwest">
        <p className="text-body-lg text-lvinit-warmgray">
          The far northwest has added a lot of rooftops quickly, and the
          bigger public amenities are still catching up. This site already has
          single-family homes on three sides, with undeveloped land to the
          north, per the staff report. The city&rsquo;s Kyle Canyon plan
          identifies this exact land as a site for a school campus and a
          regional park, and this is the city starting to deliver on that.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          For neighbors, traffic is the obvious question. The city&rsquo;s
          preliminary traffic numbers put Log Cabin Way at roughly 1 to 2
          percent of its capacity and El Capitan Way at about 6 percent, with
          Skye Canyon Park Drive at about 66 percent. Treat those as a
          planning estimate, not a promise about game-day or concert-night
          traffic. The conditions also require half-street improvements on
          El Capitan Way, may require a southbound right-turn lane and
          underground work for a future signal at Log Cabin and El Capitan,
          and require a pedestrian access plan as part of a full traffic
          study.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s also one of a few city projects reshaping this side of
          town. A{" "}
          <Link
            href="/guides/hualapai-grand-teton-police-substation-park-northwest-las-vegas"
            className={linkCls}
          >
            police substation and two-acre park at Hualapai and Grand Teton
          </Link>{" "}
          is under construction, and the{" "}
          <Link
            href="/guides/iron-mountain-road-extension-decatur-closure-northwest-las-vegas"
            className={linkCls}
          >
            Iron Mountain Road extension
          </Link>{" "}
          is changing how people get around up here.
        </p>
      </StorySection>

      <StorySection muted heading="The railroad connection">
        <p className="text-body-lg text-lvinit-warmgray">
          In early March, Fox5 reported that City Council approved Las Vegas
          firm Carpenter Sellers Del Gatto Architects to design the first
          phase, and that the park will honor the Las Vegas &amp; Tonopah Railroad, which
          connected the Union Pacific line in Las Vegas to the Bullfrog Mining
          District in 1907. The architects walked through the site&rsquo;s
          history at the September neighborhood meeting, per the staff
          report. That&rsquo;s a nice
          nod to a piece of local history most people moving into new homes
          out here have never heard of.
        </p>
      </StorySection>

      <StorySection heading="What happens next">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Done, Dec. 16, 2026:</span>{" "}
            City Council approved the general plan amendment, rezoning and
            Phase 1 site plan on a motion by Councilwoman Nancy Brune, whose
            ward includes the site.
          </li>
          <li>
            <span className="text-lvinit-black">Before construction:</span>{" "}
            the city still needs an approved traffic study, drainage study and
            building permits under the conditions.
          </li>
          <li>
            <span className="text-lvinit-black">Later phases:</span> the city
            told neighbors future phases tentatively show sports fields, are
            master planned and could change, and that Rocky Avenue would run
            through them. None of that is part of this approval.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Cost and funding.</span> The
            city told neighbors the project is federally funded. I haven&rsquo;t
            seen a budget or a specific grant in the documents.
          </li>
          <li>
            <span className="text-lvinit-black">Opening date.</span> The only
            timing on record is the city&rsquo;s 2029 estimate for Phase 1.
          </li>
          <li>
            <span className="text-lvinit-black">The school.</span> Type and
            timing of the future CCSD campus aren&rsquo;t settled in anything I
            read.
          </li>
          <li>
            <span className="text-lvinit-black">A first-hand look.</span> I
            haven&rsquo;t filmed this site for LVINIT yet. The photos here are
            from elsewhere in the northwest valley, not the park land.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Looking at the northwest as a place to live? My{" "}
          <Link
            href="/guides/monument-hills-northwest-las-vegas"
            className={linkCls}
          >
            Monument Hills guide
          </Link>{" "}
          covers one of the newest communities up here, and{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas
          </Link>{" "}
          is the place to start if you&rsquo;re new to the valley.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            City Council action minutes, Dec. 16, 2026, item 39 (26-0422).{" "}
            <a
              href="https://lasvegas.primegov.com/Public/CompiledDocument/63063"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3</span>, City Council
            approves first step for new northwest Las Vegas park, Dec. 17,
            2026.{" "}
            <a
              href="https://news3lv.com/news/local/city-council-first-step-new-northwest-las-vegas-regional-park-zoning-land-nevada-skye-canyon-tule-springs"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              news3lv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission action minutes, Nov. 10, 2026, item 26
            (26-0422).{" "}
            <a
              href="https://lasvegas.primegov.com/Public/CompiledDocument/62417"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission agenda packet and staff report for 26-0422,
            Nov. 10, 2026.{" "}
            <a
              href="https://lasvegas.primegov.com/Public/CompiledDocument/62412"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Bureau of Land Management</span>,
            &ldquo;BLM seeks input on proposed land conveyance for Las Vegas
            park,&rdquo; Feb. 27, 2026.{" "}
            <a
              href="https://www.blm.gov/announcement/blm-seeks-input-proposed-land-conveyance-las-vegas-park"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              blm.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 Las Vegas</span>, new
            northwest regional park to honor the Las Vegas &amp; Tonopah
            Railroad, March 4, 2026.{" "}
            <a
              href="https://www.fox5vegas.com/2026/03/04/new-northwest-regional-park-honor-historic-las-vegas-tonopah-railroad/"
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
