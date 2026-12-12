import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / CHINATOWN: Clark County's Spring Mountain Rd Phase 2
// (Rainbow Blvd to Decatur Blvd, bid 607931-26). Built by the LVINIT Daily
// Publisher (2026-12-12) from the Local Radar primary assignment
// LR-SPRING-MOUNTAIN-RD-PH2-RAINBOW-DECATUR-CHINATOWN (handoff
// 2026-12-12T02:40Z, i.e. Fri Dec 11 ~6:40 p.m. PT).
//
// FACT DISCIPLINE (all re-read 2026-12-12):
// - PRIMARY: County Notice of Road Construction (PDF): scope = mill and
//   overlay, pavement reconstruction, raised center medians, driveway
//   replacements, ADA upgrades, street lighting improvements, traffic signal
//   modifications, ITS infrastructure, signage replacement, utility
//   adjustments, traffic control devices, pavement markings. Contractor
//   Unicon, LLC; $5,685,000.00; start Mon Nov 30, 2026; estimated completion
//   June 2027; Mon-Fri 7:00am-3:30pm; driveway access maintained within
//   traffic control; 72-hour notices to affected addresses; CCPW
//   Construction Management (702) 455-4107; cost/schedule are best estimates.
// - PRIMARY: County 72-Hour Notice (PDF): began Nov 30, 2026; expected
//   complete by end of June 2027; minimum of 1 lane each direction with a
//   dedicated turn lane at signalized intersections; access to commercial
//   properties, sidewalks, ADA routes and bus stops maintained or detoured;
//   general line (702) 455-6000; InTheWorks@clarkcountynv.gov; FixIt app.
// - PRIMARY: County news release (clarkcountynv.gov/news/120926-...):
//   $5.7M second phase; completion expected Fall 2027; some areas may have
//   24-hour lane restrictions; sidewalk detours and limited driveway access;
//   Commissioner Justin Jones quote; supports Inspiring Spring Mountain
//   Redevelopment Plan.
// - PRIMARY: County news release (111726): ULI Nevada 2026 Placemaking Award;
//   plan has eight goals; corridor >1,500 businesses, ~85% under 20
//   employees; corridor grant program; new crosswalk at Spring Mountain and
//   Arville; 20 pop-up events, roundtables, surveys in English, Mandarin and
//   Spanish.
// - SUPPORTING (attributed): News 3, Aug. 10, 2026: commission approved the
//   Unicon contract; Phase 3 would cover I-15 to Decatur (remove a westbound
//   lane to widen sidewalks, trees, lighting), no final timeline; 26 grants
//   ~$1.27M for private properties, separate from the road work. Fox5 and
//   News 3 (Dec. 9-10): fall 2027.
// OMITTED ON PURPOSE (unresolved / doNotClaim): a firm finish date (both
//   county figures attributed); Phase 1 limits/dates; specific driveway,
//   median or left-turn changes at named businesses; Phase 3 funding/schedule;
//   travel-time or safety outcomes; which unincorporated town each block
//   sits in; the "$280 million private investment" figure (plan-level
//   promotional stat, not needed).
// IMAGERY: no first-party photo of Spring Mountain Rd or Chinatown exists in
//   the image library or repo, and no morning media was added. Card uses a
//   generated editorial cover; hero is photoless. County cross section and
//   exhibit are NOT used as LVINIT imagery. No image-library usage applies.
//   node scripts/generate-guide-cover.mjs --slug spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas \
//     --category "Local Feature" --subject "Spring Mountain Rd" \
//     --out spring-mountain-road-chinatown-construction-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/spring-mountain-road-rainbow-decatur-construction-chinatown-las-vegas";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SRC = {
  county:
    "https://www.clarkcountynv.gov/government/departments/public_works_department/spring-mountain-rainbow-to-decatur-ph2",
  notice:
    "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:b0519434-2140-42a6-b2fa-acfc1590e3ff/original/as/Notice-of-Road-Construction.pdf",
  notice72:
    "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:daf6bcf9-34c8-4993-8fbe-7e691403c796/original/as/72-Hour-Notice-of-Road-Construction.pdf",
  release: "https://www.clarkcountynv.gov/news/120926-spring-mountain-rd-project",
  releasePlan: "https://www.clarkcountynv.gov/news/111726-spring-mountain-redevelopment",
  news3Approval:
    "https://news3lv.com/news/local/clark-county-approves-57m-spring-mountain-road-upgrades",
  fox5: "https://www.fox5vegas.com/2026/12/10/spring-mountain-road-construction-begins-las-vegas/",
};

const TITLE =
  "Why Spring Mountain Road Is Torn Up Between Rainbow and Decatur, and How Long It Lasts";

const meta: StoryMeta = {
  title: "Spring Mountain Rd Construction, Rainbow to Decatur: What & How Long | LVINIT",
  headline: TITLE,
  description:
    "Clark County started a $5.7 million rebuild of Spring Mountain Road between Rainbow and Decatur on Nov. 30. What's being built along the Chinatown corridor, how lanes and driveways are affected, and when the county expects it to finish.",
  path: PATH,
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Spring Mountain Rd Construction", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function SpringMountainRoadConstructionPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The cones on Spring Mountain Road west of Decatur are Clark County's $5.7 million rebuild of the street: new pavement, raised medians, new driveways and sidewalk ramps, lighting and signals. Work started Nov. 30 and runs well into 2027.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More road work and what it means for getting around.",
        stories: [
          {
            name: "Charleston Blvd Storm Drain",
            href: "/guides/charleston-boulevard-storm-drain-arts-district-las-vegas",
            category: "Local Feature",
            dek: "Why Charleston through the Arts District is torn up, and when it ends.",
          },
          {
            name: "215 / Summerlin Pkwy Ramp Shift",
            href: "/guides/summerlin-parkway-215-interchange-ramp-shift-las-vegas",
            category: "Local Feature",
            dek: "The ramp to the northbound 215 moves Dec. 17.",
          },
          {
            name: "Southwest Las Vegas",
            href: "/neighborhoods/southwest-las-vegas",
            category: "Neighborhood",
            dek: "What the southwest valley is like to live in, and where it starts.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about living on the west side?",
        body:
          "The neighborhoods around Spring Mountain Road put you close to the Strip, the 215 and a lot of great food. If you want the honest version of what living out here is like, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you've driven Spring Mountain Road between Rainbow and Decatur since the end of November, you've hit the cones. That's Clark County rebuilding the street: about $5.7 million of new pavement, raised center medians, new driveways, ADA ramps, lighting and signal work along the western stretch of the Chinatown corridor. Work started Nov. 30, 2026. The county's construction notice estimates it wraps up by the end of June 2027, while the county's own announcement says fall 2027. Here's what's going in, what it means for driving and parking out here, and how to keep up."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Where:</span> Spring Mountain
            Road from Rainbow Boulevard east to Decatur Boulevard.
          </li>
          <li>
            <span className="text-lvinit-black">What:</span> mill and overlay
            plus full pavement reconstruction in spots, raised center
            medians, replacement driveways, ADA upgrades, better street
            lighting, traffic signal changes, new traffic-signal technology,
            new signs and striping.
          </li>
          <li>
            <span className="text-lvinit-black">Cost and contractor:</span>{" "}
            $5,685,000, Unicon, LLC.
          </li>
          <li>
            <span className="text-lvinit-black">Lanes:</span> down to as few
            as one lane each way, with a dedicated turn lane kept at
            signalized intersections.
          </li>
          <li>
            <span className="text-lvinit-black">Hours:</span> generally Monday
            through Friday, 7 a.m. to 3:30 p.m. The county says some areas may
            have 24-hour lane restrictions.
          </li>
          <li>
            <span className="text-lvinit-black">How long:</span> the
            county&rsquo;s construction notices say June 2027; its Dec. news
            release says fall 2027. Plan on the later one.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What's actually being built">
        <p className="text-body-lg text-lvinit-warmgray">
          According to the county&rsquo;s{" "}
          <a href={SRC.notice} className={extCls} target="_blank" rel="noopener noreferrer">
            notice of road construction
          </a>
          , this is a top-to-bottom refresh of the street surface and
          everything along its edges: milling and repaving, rebuilding
          pavement where it&rsquo;s too far gone to patch, adding raised
          center medians, replacing driveways, upgrading sidewalk ramps and
          crossings for ADA access, improving the existing streetlights,
          modifying traffic signals, adding intelligent transportation system
          (ITS) equipment, and replacing signs and lane markings. There&rsquo;s
          also utility adjustment work underneath.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The piece most people will notice when it&rsquo;s done is the raised
          medians. The county has published a cross section on its{" "}
          <a href={SRC.county} className={extCls} target="_blank" rel="noopener noreferrer">
            project page
          </a>
          , but it hasn&rsquo;t laid out block-by-block which left turns or
          median openings change, so I&rsquo;m not going to guess at how it
          affects any particular business&rsquo;s driveway. If you run a
          business or live on this stretch, the county says it sends a
          separate notice to affected addresses 72 hours before work hits
          your frontage, and the contractor is supposed to coordinate with
          properties whose driveways are directly affected.
        </p>
      </StorySection>

      <StorySection heading="Why the county is doing it">
        <p className="text-body-lg text-lvinit-warmgray">
          The{" "}
          <a href={SRC.release} className={extCls} target="_blank" rel="noopener noreferrer">
            county&rsquo;s announcement
          </a>{" "}
          frames this as the second phase of improvements on Spring Mountain,
          aimed at traffic flow, pedestrian safety, accessibility and
          connectivity. Commissioner Justin Jones, who represents the area,
          called it &ldquo;a major step toward a safer and more connected
          Chinatown.&rdquo;
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s part of a bigger push. The county&rsquo;s Inspiring
          Spring Mountain Redevelopment Plan is its roadmap for the Chinatown
          corridor, and{" "}
          <a href={SRC.releasePlan} className={extCls} target="_blank" rel="noopener noreferrer">
            per the county
          </a>
          , that corridor has more than 1,500 businesses, about 85% of them
          with fewer than 20 employees. The plan pairs public road work like
          this with a grant program for private storefronts, lighting and
          placemaking, plus things already on the ground like the newer
          crosswalk at Spring Mountain and Arville and the painted utility
          boxes and murals you&rsquo;ve probably seen.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The grants are separate money from this road contract. News 3{" "}
          <a href={SRC.news3Approval} className={extCls} target="_blank" rel="noopener noreferrer">
            reported in August
          </a>{" "}
          that the county approved 26 grants totaling about $1.27 million for
          private properties along the corridor.
        </p>
      </StorySection>

      <StorySection muted heading="Getting around while it's happening">
        <p className="text-body-lg text-lvinit-warmgray">
          Spring Mountain is a lot of people&rsquo;s main way across this part
          of town, and it&rsquo;s a big part of the valley&rsquo;s food scene.
          A few things worth knowing from the county&rsquo;s{" "}
          <a href={SRC.notice72} className={extCls} target="_blank" rel="noopener noreferrer">
            72-hour notice
          </a>
          :
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Businesses stay
            reachable.</span> Access to commercial properties, sidewalks, ADA
            routes and bus stops is supposed to be maintained or detoured. A
            cone in front of a plaza isn&rsquo;t a sign it&rsquo;s closed.
          </li>
          <li>
            <span className="text-lvinit-black">Expect a squeeze, not a
            shutdown.</span> Traffic can drop to one lane each direction, with
            turn lanes kept at signalized intersections.
          </li>
          <li>
            <span className="text-lvinit-black">Weekday daytime is the
            busy window.</span> Crews generally work 7 a.m. to 3:30 p.m.
            Monday through Friday, though some lane restrictions may stay up
            around the clock.
          </li>
          <li>
            <span className="text-lvinit-black">Alternates.</span> The county
            encourages local traffic to use alternate routes when it can. Its
            notices don&rsquo;t name specific ones, so check a navigation app
            before you go.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="What comes after this phase">
        <p className="text-body-lg text-lvinit-warmgray">
          The section east of here, between Decatur and the I-15, is the part
          of Spring Mountain most people picture when they say
          &ldquo;Chinatown.&rdquo; News 3 reported in August that a future
          Phase 3 would cover that stretch, with plans that include removing
          a westbound lane to widen sidewalks and adding street trees and
          lighting. Commissioner Jones told News 3 he hoped work could start
          within one to two years, but there&rsquo;s no final construction
          timeline, and I haven&rsquo;t seen it funded or scheduled.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          My take: this is one of those projects that&rsquo;s annoying for six
          months to a year and then quietly makes the street better. If
          you&rsquo;re already dealing with cones elsewhere, you&rsquo;re not
          imagining it; the{" "}
          <Link
            href="/guides/charleston-boulevard-storm-drain-arts-district-las-vegas"
            className={linkCls}
          >
            Charleston storm drain through the Arts District
          </Link>{" "}
          and the{" "}
          <Link
            href="/guides/summerlin-parkway-215-interchange-ramp-shift-las-vegas"
            className={linkCls}
          >
            215 and Summerlin Parkway interchange rebuild
          </Link>{" "}
          are running at the same time. If you&rsquo;re new here or thinking
          about it, the{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          covers how getting around shapes where people end up living, and
          our{" "}
          <Link href="/neighborhoods/southwest-las-vegas" className={linkCls}>
            southwest Las Vegas guide
          </Link>{" "}
          covers the wider southwest side of the valley.
        </p>
      </StorySection>

      <StorySection muted heading="How to get updates">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Project page:</span>{" "}
            <a href={SRC.county} className={extCls} target="_blank" rel="noopener noreferrer">
              Clark County Spring Mountain Road, Rainbow to Decatur (Phase 2)
            </a>
            , with the cross section, limits exhibit, notices and a monthly
            look-ahead.
          </li>
          <li>
            <span className="text-lvinit-black">General questions:</span>{" "}
            email{" "}
            <a href="mailto:InTheWorks@clarkcountynv.gov" className={extCls}>
              InTheWorks@clarkcountynv.gov
            </a>
            , use the FixIt Clark County app, or call Clark County Public Works
            at 702-455-6000.
          </li>
          <li>
            <span className="text-lvinit-black">Construction concerns:</span>{" "}
            the county lists its Construction Management Division at
            702-455-4107.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">A firm finish date.</span> The
            county&rsquo;s notices say June 2027; its announcement, Fox5 and
            News 3 say fall 2027. The county calls its schedule a best
            estimate.
          </li>
          <li>
            <span className="text-lvinit-black">Specific median and
            turn changes.</span> I haven&rsquo;t seen a block-by-block
            breakdown, so I&rsquo;m not naming any business or driveway.
          </li>
          <li>
            <span className="text-lvinit-black">Phase 3 timing.</span> It&rsquo;s
            described as future work with no final timeline.
          </li>
          <li>
            <span className="text-lvinit-black">Traffic or safety
            results.</span> The county hasn&rsquo;t published an estimate,
            and I&rsquo;m not going to guess at one.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County Public
            Works</span>, Spring Mountain Road, Rainbow Boulevard to Decatur
            Boulevard (Phase 2) project page.{" "}
            <a href={SRC.county} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Notice of
            Road Construction, 607931-26 Spring Mountain Rd Phase 2.{" "}
            <a href={SRC.notice} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, 72-Hour
            Notice of Construction, 607931-26 Spring Mountain Rd Phase 2.{" "}
            <a href={SRC.notice72} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, news
            release on the start of Spring Mountain Road construction, Dec.
            2026.{" "}
            <a href={SRC.release} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, news
            release on the ULI Nevada award for the Spring Mountain
            redevelopment plan, Nov. 2026.{" "}
            <a href={SRC.releasePlan} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 (KSNV)</span>,
            &ldquo;Clark County approves $5.7M Spring Mountain Road
            upgrades&rdquo;, Aug. 10, 2026.{" "}
            <a href={SRC.news3Approval} className={extCls} target="_blank" rel="noopener noreferrer">
              news3lv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;Spring
            Mountain Road construction begins in Las Vegas&rdquo;, Dec. 10,
            2026.{" "}
            <a href={SRC.fox5} className={extCls} target="_blank" rel="noopener noreferrer">
              fox5vegas.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
