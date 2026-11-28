import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEIGHBORHOODS & LIVING / TRAILS — CC-215 Western Beltway Trail: Charleston
// Blvd undercrossing and Fort Apache Rd-Peace Way trail extension.
// Built by the LVINIT Daily Publisher (2026-11-28) from Local Radar assignment
// LR-WESTERN-BELTWAY-TRAIL-CHARLESTON-UNDERCROSSING (run 36, READY - FIRST-
// PARTY MEDIA RECOMMENDED).
//
// FACT DISCIPLINE (sources read 2026-11-28):
// - PRIMARY: Clark County Public Works, Notice of Road Construction, "CC-215
//   Western Beltway Trail Improvements, Fort Apache Rd to Peace Way and
//   Charleston Blvd Undercrossing" (PDF): two new Western Beltway Trail
//   segments; trail undercrossings west of CC-215 under Charleston Blvd and an
//   extension of the multi-use trail west of CC-215 between Fort Apache Rd and
//   Peace Way. Las Vegas Paving; bid 607414-24; contract $18,665,000.00; start
//   Mon Nov 3, 2025; estimated completion August 2026; county says cost and
//   schedule are best estimates, subject to change.
// - KLAS / 8 News Now (Nov 18, 2026, via Yahoo): $18.7 million project funded
//   by the RTC; undercrossing tunnels at Charleston let trail users pass
//   without crossing traffic; 1,635-ft segment links the trail south of Peace
//   Way to the segment north of Fort Apache Rd; ribbon cutting Thursday 8 a.m.
//   at the NW corner of W. Charleston and the beltway, Commissioners April
//   Becker and Justin Jones, Public Works, Las Vegas Paving.
// - LVSportsBiz (Nov 19, 2026): ribbon cut that morning by Jones and Becker;
//   tunnel open "a few weeks"; a few turns, short pathway back up to the trail
//   at grade; replaced at-grade crossing of eight-lane Charleston; curb cuts at
//   45 degrees pointed riders into turning drivers' paths.
// - Fox5 (Sept 28, 2026): Jones quotes; unnamed critics call the cost wasteful
//   given signalized crosswalks at Fort Apache, Peace Way and Charleston.
// OMITTED ON PURPOSE: a first-open date (unknown), a final cost (only the
//   contract and reported figures exist), tunnel length, lighting, hours,
//   parking, and any claim that the Fort Apache-Peace Way segment is open
//   (no source says so explicitly). No first-person visit claim.
// IMAGERY: no first-party photo of the undercrossing exists and no Media
//   Image Library asset shows it, so the page runs photoless and the card
//   uses its designed fallback. No image-library usage records change.
// ---------------------------------------------------------------------------

const PATH = "/guides/beltway-trail-charleston-undercrossing-summerlin-las-vegas";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const COUNTY_NOTICE =
  "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:d9443cba-07fe-4b36-970c-4b1d254353a2/original/as/107.23-Notice-of-Road-Construction-Western-Beltway-Trail.pdf";
const KLAS =
  "https://www.yahoo.com/news/articles/clark-county-celebrates-completion-western-190152311.html";
const LVSPORTSBIZ =
  "https://lvsportsbiz.com/2026/11/19/clark-county-ribbon-cutting-for-trail-improvement-project-that-might-just-save-a-life-thank-you-clark-county-commissioner-justin-jones/";
const FOX5 =
  "https://www.fox5vegas.com/2026/09/28/cone-zone-clark-county-building-underpasses-protect-cyclists-beltway-trail/";

const TITLE =
  "The 215 Beltway Trail Now Goes Under Charleston: What Changed for Summerlin Walkers and Riders";

const meta: StoryMeta = {
  title: "Beltway Trail Charleston Tunnel: What Changed at the 215 | LVINIT",
  headline: TITLE,
  description:
    "Clark County built trail tunnels under Charleston Boulevard at the 215, so Beltway Trail users no longer cross eight lanes of traffic at the interchange. What was built, what it cost and what's still unconfirmed.",
  path: PATH,
  datePublished: "2026-11-28",
  dateModified: "2026-11-28",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Beltway Trail Charleston undercrossing", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function BeltwayTrailCharlestonUndercrossingPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Neighborhoods & Living",
        headline: TITLE,
        subheadline:
          "Trail tunnels under Charleston Boulevard replace the at-grade crossing at the interchange. The county held the ribbon cutting Nov. 19.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on Summerlin and the trails going in around the valley.",
        stories: [
          {
            name: "Red Rock Legacy Trail",
            href: "/guides/red-rock-legacy-trail-summerlin-las-vegas",
            category: "Local Feature",
            dek: "What's open now on the paved trail toward Red Rock, and what comes next.",
          },
          {
            name: "Summerlin Parkway Trail",
            href: "/guides/summerlin-parkway-trail-summerlin-las-vegas",
            category: "Local Feature",
            dek: "What the city is building from the 215 to Rampart.",
          },
          {
            name: "Summerlin",
            href: "/neighborhoods/summerlin",
            category: "Neighborhoods",
            dek: "The villages, Summerlin West and how the area actually fits together.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about Summerlin?",
        body:
          "Tell me how you like to spend your mornings and I'll give you an honest read on which part of the valley fits.",
      }}
    >
      <StoryLede
        kicker="Neighborhoods & Living"
        lead="If you've ridden or run the 215 Beltway Trail through Summerlin, you know the Charleston crossing: wait for the light, then cross eight lanes of traffic with cars coming off and onto the freeway. That crossing is no longer the only way through. Clark County built trail tunnels under Charleston Boulevard on the west side of the 215, and commissioners cut the ribbon on Nov. 19. Here's what changed, what was built, and what I still can't confirm."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> trail
            undercrossings beneath Charleston Boulevard, west of the 215, so
            Western Beltway Trail users can pass the interchange without
            crossing traffic, per the Clark County construction notice and
            KLAS.
          </li>
          <li>
            <span className="text-lvinit-black">Also in the project:</span> a
            new 1,635-foot stretch of trail linking the existing trail south of
            Peace Way to the segment north of Fort Apache Road, KLAS reported.
            The county describes it as an extension of the trail west of the
            215 between Fort Apache Road and Peace Way.
          </li>
          <li>
            <span className="text-lvinit-black">Cost:</span> the county&rsquo;s
            notice lists an $18,665,000 contract with Las Vegas Paving. KLAS
            called it an $18.7 million project, funded by the Regional
            Transportation Commission.
          </li>
          <li>
            <span className="text-lvinit-black">Timeline:</span> construction
            started Nov. 3, 2025. Commissioners Justin Jones and April Becker
            cut the ribbon on Thursday, Nov. 19, 2026, and reports say the
            tunnels had already been open for a few weeks by then.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What the old crossing was like">
        <p className="text-body-lg text-lvinit-warmgray">
          The Western Beltway Trail runs alongside the 215 on the west side of
          the valley, and at Charleston it used to put you right into the
          interchange. Charleston there is eight lanes, and trail users crossed
          it at grade, alongside drivers turning to and from the freeway ramps.
          LVSportsBiz, which covered the ribbon cutting, described the risk
          plainly: drivers getting on or off the beltway could hit cyclists who
          had the right of way, and the angled curb cuts pointed riders into
          the path of turning cars.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Commissioner Justin Jones, who pushed for the project, put it this
          way to Fox5 in September while it was under construction:
          &ldquo;We are building underpasses so that if you&rsquo;re on the
          trail, you can just bypass going on the roads altogether.&rdquo; He
          called it &ldquo;a game changer.&rdquo;
        </p>
      </StorySection>

      <StorySection heading="What's there now">
        <p className="text-body-lg text-lvinit-warmgray">
          Instead of crossing at the signal, the trail now drops under
          Charleston. According to LVSportsBiz, the tunnel isn&rsquo;t a
          straight shot: it has a few turns, then a short path brings you back
          up to the trail at street level. The county held the ribbon cutting at
          the northwest corner of West Charleston and the beltway.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The second piece is farther along the 215, near Fort Apache Road and
          Peace Way, where the county built a new segment of trail on the west
          side of the freeway. KLAS described it as creating a continuous trail
          connection through that part of the southwest valley. I haven&rsquo;t
          seen a source say explicitly that this segment is open yet, so check
          it before you plan a route around it.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          One thing not to mix up: Clark County is also widening the 215 itself
          north of Charleston and rebuilding the Summerlin Parkway interchange.
          Those are separate projects with their own schedules, and you may
          still run into cones and work zones near the trail.
        </p>
      </StorySection>

      <StorySection muted heading="Was it worth $18.7 million?">
        <p className="text-body-lg text-lvinit-warmgray">
          Not everyone thinks so. Fox5 reported that critics called the spending
          wasteful, since people can already cross at signalized crosswalks at
          Fort Apache, Peace Way and Charleston at the 215. Jones&rsquo;s answer
          to Fox5: &ldquo;These are dollars the taxpayers pay in order to keep
          us all safe on our roadways.&rdquo;
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          My take: a signalized crosswalk at a freeway interchange is a very
          different thing for a parent riding with a kid, or a new rider, than
          it is for a confident road cyclist. The point of a separated trail is
          that people who aren&rsquo;t comfortable around traffic will actually
          use it. Whether that&rsquo;s worth the price is a fair debate. What
          isn&rsquo;t up for debate is that the busiest crossing on this stretch
          of trail no longer requires you to cross traffic.
        </p>
      </StorySection>

      <StorySection heading="What it means if you live out here">
        <p className="text-body-lg text-lvinit-warmgray">
          For anyone living in{" "}
          <Link href="/neighborhoods/summerlin" className={linkCls}>
            Summerlin
          </Link>{" "}
          or along the west side of the 215, the Beltway Trail is the
          north-south spine for walking and riding, and Charleston was one of
          the spots that kept people off it. With the tunnels in, it gets
          easier to treat the trail as a way to get around, not just a loop you
          drive to.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It also fits a bigger pattern on the west side. The{" "}
          <Link
            href="/guides/red-rock-legacy-trail-summerlin-las-vegas"
            className={linkCls}
          >
            Red Rock Legacy Trail
          </Link>{" "}
          now starts at Charleston and Sky Vista and heads west toward Red Rock,
          and the City of Las Vegas is building the{" "}
          <Link
            href="/guides/summerlin-parkway-trail-summerlin-las-vegas"
            className={linkCls}
          >
            Summerlin Parkway Trail
          </Link>{" "}
          to link the Beltway Trail with the Bonanza Trail. On the other ends of
          the valley, North Las Vegas is extending the{" "}
          <Link
            href="/guides/i-215-northern-beltway-trail-north-las-vegas"
            className={linkCls}
          >
            I-215 Northern Beltway Trail
          </Link>{" "}
          and the county is paving the{" "}
          <Link
            href="/guides/blue-diamond-wash-trail-southwest-las-vegas"
            className={linkCls}
          >
            Blue Diamond Wash Trail
          </Link>{" "}
          in the southwest.
        </p>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The exact opening day.</span>{" "}
            Reports say the tunnels were open a few weeks before the Nov. 19
            ribbon cutting. I couldn&rsquo;t find the first day.
          </li>
          <li>
            <span className="text-lvinit-black">A final cost.</span> The
            figures here are the contract amount and the reported project
            cost, not a final accounting.
          </li>
          <li>
            <span className="text-lvinit-black">Tunnel details.</span> Length,
            lighting and hours weren&rsquo;t in anything I read.
          </li>
          <li>
            <span className="text-lvinit-black">Parking.</span> I&rsquo;m not
            pointing you to a trailhead lot I haven&rsquo;t confirmed.
          </li>
          <li>
            <span className="text-lvinit-black">The Fort Apache to Peace Way
            segment.</span> Part of the project, but I haven&rsquo;t seen it
            confirmed open.
          </li>
          <li>
            <span className="text-lvinit-black">First-hand look.</span> I
            haven&rsquo;t walked or ridden the tunnel for LVINIT yet, so this
            piece rests on the county&rsquo;s notice and news reporting.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Questions about the project can go to Clark County Public Works at
          (702) 455-6000 or InTheWorks@clarkcountynv.gov. New to the valley?
          Start with{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County Public Works</span>,
            Notice of Road Construction, CC-215 Western Beltway Trail
            Improvements, Fort Apache Rd to Peace Way and Charleston Blvd
            Undercrossing.{" "}
            <a
              href={COUNTY_NOTICE}
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">KLAS / 8 News Now</span>, Clark
            County celebrates completion of Western Beltway Trail safety
            improvements, Nov. 18, 2026.{" "}
            <a
              href={KLAS}
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              yahoo.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">LVSportsBiz</span>, ribbon
            cutting coverage, Nov. 19, 2026.{" "}
            <a
              href={LVSPORTSBIZ}
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lvsportsbiz.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 Las Vegas</span>, Cone
            Zone: Clark County building underpasses on the Beltway Trail, Sept.
            28, 2026.{" "}
            <a
              href={FOX5}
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
