import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / INFRASTRUCTURE: Harry Reid International Airport's
// "Next Era LAS" modernization concepts, presented to the Clark County
// Commission on Tue Dec 15, 2026, with a community survey opened the same day.
// Built by the LVINIT Daily Publisher (2026-12-16) from Local Radar primary
// assignment LR-NEXT-ERA-LAS-AIRPORT-MODERNIZATION.
//
// FACT DISCIPLINE, all re-read this run (2026-12-16):
// - CCDOA release, Dec 15, 2026 (PRIMARY, full text read): presentation of
//   initial design concepts to the BCC; three focus areas (Terminal 1
//   redevelopment, Terminal 3 optimization, roadway circulation between
//   terminals); T1 pier-style concourses replacing cluster concourses would
//   "add up to 14 new gates"; larger hold rooms; T3 ticketing reconfiguration
//   and a baggage handling "superhighway"; planned roadway flyovers; current
//   projects (T1 vertical circulation; relocating black car / rideshare / taxi
//   pickup with direct access from baggage claim); "in the planning stages";
//   survey via NextEraLAS.com.
// - harryreidairport.com/las-modernization (NextEraLAS.com redirects there,
//   read): "Modernization is still in the planning stages"; "an increase of
//   gates at the end of the program"; "Take survey" button. No cost, timeline,
//   survey deadline or T3 name on the page.
// - Clark County Legistar, Dec 15 BCC agenda item 56 (via Local Radar).
// - Fox5, June 16, 2026 (read, context, attributed): ~55M passengers in 2025,
//   ~41M through T1; officials project "severely constrained" by 2033; C/D
//   tram replacement; Southern Nevada Supplemental Airport projected 2037.
// OMITTED (unresolved / conflicting): cost and funding; construction start,
// phasing and completion dates (older coverage gives dates and a different
// gate total that the Dec 15 release does not use); survey closing date;
// Terminal 3's new name (release heading says "Renaming", no name given);
// commission discussion (minutes not posted).
// MUST NOT CLAIM: approval, construction start, a firm "14 more gates" without
// "up to", any cost or date, a T3 name, or that LVINIT photographed the
// airport.
// IMAGERY: no airport / terminal photography exists in the image library (54
// images searched) and no morning media was added. Airport renderings are
// CCDOA-owned and not used. Photoless hero; card uses a generated editorial
// cover. No image-library usage applies.
//   node scripts/generate-guide-cover.mjs --slug harry-reid-airport-next-era-las-modernization-terminal-1-terminal-3 \
//     --category "Local Feature" --subject "Next Era LAS" \
//     --out next-era-las-airport-modernization-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/harry-reid-airport-next-era-las-modernization-terminal-1-terminal-3";
const TITLE =
  "Harry Reid Airport’s Next Era LAS Plan: A Rebuilt Terminal 1, Flyovers Between Terminals, and a Survey Locals Can Take";
const RELEASE_URL =
  "https://www.harryreidairport.com/newsroom/press-releases/next-era-las-airport-unveils-initial-modernization-desisngs-and-invites-community-feedback";
const PROGRAM_URL = "https://www.harryreidairport.com/las-modernization";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const meta: StoryMeta = {
  title: "Next Era LAS: Harry Reid Airport Terminal 1 & 3 Plans | LVINIT",
  headline: TITLE,
  description:
    "Harry Reid International Airport showed its first Next Era LAS concepts on Dec. 15: pier-style concourses at Terminal 1 with up to 14 new gates, Terminal 3 changes, and flyovers between terminals. What's planned, what's already underway, and how to take the survey.",
  path: PATH,
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Next Era LAS Airport Plan", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function NextEraLasAirportPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "These are early design concepts, not an approved project. There's no price tag or construction date yet, and the airport is asking residents what they think.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on how people get around Las Vegas, and what's changing.",
        stories: [
          {
            name: "Driverless Ubers in Las Vegas",
            href: "/guides/driverless-uber-las-vegas-motional-robotaxi",
            category: "Local Feature",
            dek: "How Motional's robotaxis on Uber work, how to opt in or say no, and what hasn't been published.",
          },
          {
            name: "The Vegas Loop under downtown",
            href: "/guides/vegas-loop-downtown-las-vegas-tunnel-expansion",
            category: "Local Feature",
            dek: "Where the Boring Company got approval to tunnel, and the airport link it's ultimately aiming for.",
          },
          {
            name: "Moving to Las Vegas",
            href: "/guides/moving-to-las-vegas",
            category: "Moving Here",
            dek: "The bigger picture on living here, from neighborhoods to everyday logistics.",
          },
        ],
      }}
      ctas={{
        heading: "Moving here and flying a lot?",
        body:
          "How far you live from the airport matters more than people think. If you're figuring out which part of the valley fits your travel life, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Harry Reid International Airport has shown its first designs for what it's calling Next Era LAS, a long-term plan to rebuild Terminal 1, rework parts of Terminal 3, and add roadway flyovers between the two. The Clark County Department of Aviation presented the concepts to the County Commission on Tuesday, Dec. 15, 2026, and opened a community survey the same day. It's still in the planning stage: no cost, no construction start and no finish date have been published."
      />

      <StorySection heading="What the airport is proposing">
        <p className="text-body-lg text-lvinit-warmgray">
          According to the airport&rsquo;s Dec. 15 announcement, the program
          has three parts.
        </p>
        <h3 className="mt-8 font-display text-subhead font-bold text-lvinit-black">
          Terminal 1: a redesign from security to the gates
        </h3>
        <p className="mt-3 text-body-lg text-lvinit-warmgray">
          This is the big one. The plan replaces Terminal 1&rsquo;s existing
          cluster concourses with a pier-style design. The airport
          says that would &ldquo;add up to 14 new gates,&rdquo; along with
          larger hold rooms to cut down on crowding at the gate, more
          amenities, and a more consistent layout that it says should help
          airlines turn planes around faster. The program page describes it as
          &ldquo;an increase of gates at the end of the program,&rdquo; so
          read the 14 as a ceiling, not a promise.
        </p>
        <h3 className="mt-8 font-display text-subhead font-bold text-lvinit-black">
          Terminal 3: ticketing and baggage
        </h3>
        <p className="mt-3 text-body-lg text-lvinit-warmgray">
          Terminal 3 isn&rsquo;t getting torn down. The proposal reconfigures
          the ticketing area to use the space better and builds a new baggage
          handling &ldquo;superhighway&rdquo; to support operations and make
          room for additional airlines. The release titles this section
          &ldquo;Terminal 3 Optimization and Renaming,&rdquo; but it
          doesn&rsquo;t say what the new name would be, so neither will I.
        </p>
        <h3 className="mt-8 font-display text-subhead font-bold text-lvinit-black">
          Roads: flyovers between the terminals
        </h3>
        <p className="mt-3 text-body-lg text-lvinit-warmgray">
          The airport is planning roadway flyovers meant to improve traffic
          between Terminal 1 and Terminal 3, reduce curbside congestion, and
          separate commuter traffic from airport traffic. If you&rsquo;ve
          ever cut through the airport roads to avoid a backup, or sat in the
          pickup loop on a Sunday afternoon, that last part is aimed at you.
          No flyover locations or designs have been published beyond the
          concepts.
        </p>
      </StorySection>

      <StorySection muted heading="What's already happening at Terminal 1">
        <p className="text-body-lg text-lvinit-warmgray">
          Some of the ground-level work isn&rsquo;t waiting for the big plan.
          The airport lists two current projects:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Separating people from
            cars outside baggage claim.</span> The airport calls it
            &ldquo;vertical circulation&rdquo;: keeping passengers walking out
            of baggage claim from crossing paths with vehicles (currently
            taxis) on their way to pickup or the rideshare area.
          </li>
          <li>
            <span className="text-lvinit-black">Moving rideshare, taxi and
            black car pickup.</span> Those pickup areas are being relocated,
            with direct access from baggage claim, which the airport says
            should be more intuitive than the current setup.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The airport hasn&rsquo;t published a completion date for either. If
          you pick people up at Terminal 1 regularly, expect the rideshare and
          taxi routine to change at some point, and follow the airport&rsquo;s
          signs rather than habit. (Robotaxis are a separate question: whether{" "}
          <Link
            href="/guides/driverless-uber-las-vegas-motional-robotaxi"
            className={linkCls}
          >
            driverless Ubers
          </Link>{" "}
          serve the airport hasn&rsquo;t been published.)
        </p>
      </StorySection>

      <StorySection heading="Why the airport is doing this">
        <p className="text-body-lg text-lvinit-warmgray">
          Terminal 1 carries most of the load. Fox5 reported in June that
          about 55 million people used the airport in 2025, roughly 41 million
          of them through Terminal 1, and that airport officials project the
          landlocked airport will reach &ldquo;severely constrained&rdquo;
          levels by 2033. &ldquo;Anyone that&rsquo;s been to the airport,
          especially at Terminal 1, we are congested,&rdquo; Clark County
          Director of Aviation Jim Chrisley said at the time.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          At that same June meeting, commissioners pressed the airport on when
          the aging Terminal 1 would get real upgrades, and officials said
          renderings would come by the end of the year. Tuesday&rsquo;s
          presentation is that follow-through.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          One thing to keep straight: more gates and bigger hold rooms help
          with crowding inside the terminal, but they don&rsquo;t add runway
          capacity. Chrisley told Fox5 a new runway can&rsquo;t be built at
          Harry Reid, which is why the county is separately pursuing the
          Southern Nevada Supplemental Airport near Jean, with a projected
          completion of 2037. That&rsquo;s a different project from Next Era
          LAS.
        </p>
      </StorySection>

      <StorySection muted heading="What we don't know yet">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Cost and funding.</span> Not
            published.
          </li>
          <li>
            <span className="text-lvinit-black">When construction starts or
            ends.</span> Not published. Nothing here is under construction
            beyond the Terminal 1 curbside projects above.
          </li>
          <li>
            <span className="text-lvinit-black">Approval.</span> This was a
            presentation of initial concepts. The airport says community input
            will &ldquo;help inform the next phase of planning and
            design.&rdquo;
          </li>
          <li>
            <span className="text-lvinit-black">Terminal 3&rsquo;s new
            name.</span> Not announced.
          </li>
          <li>
            <span className="text-lvinit-black">How long the survey stays
            open.</span> No closing date is posted, so if you want a say,
            don&rsquo;t sit on it.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          You may see older numbers for gate totals and construction years in
          earlier coverage of the airport&rsquo;s expansion. The Dec. 15
          announcement doesn&rsquo;t use them, so I&rsquo;m leaving them out
          until the airport publishes its own.
        </p>
      </StorySection>

      <StorySection heading="How to weigh in">
        <p className="text-body-lg text-lvinit-warmgray">
          The airport is asking residents, passengers and frequent travelers
          to look at the concepts and fill out a short survey. NextEraLAS.com
          redirects to the{" "}
          <a
            href={PROGRAM_URL}
            className={extCls}
            target="_blank"
            rel="noopener noreferrer"
          >
            program page on harryreidairport.com
          </a>
          , which has the overview and a &ldquo;Take survey&rdquo; button.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Locals use this airport differently than visitors do. We&rsquo;re
          the ones doing early-morning drop-offs, holiday pickups and
          last-minute work trips, and we know which curb backs up and when.
          That&rsquo;s exactly the kind of feedback a planning-stage survey
          can use.
        </p>
      </StorySection>

      <StorySection muted heading="What it means if you live here">
        <p className="text-body-lg text-lvinit-warmgray">
          Short term, not much changes for your next flight beyond the
          pickup-area work at Terminal 1. Longer term, this is the plan that
          decides what flying out of Las Vegas feels like for the next
          generation: less crowding at the gate, a clearer curb, and roads
          that don&rsquo;t mix your commute with airport traffic. Big airport
          projects usually mean years of detours and construction once they
          start, so it&rsquo;s worth paying attention now, while the design is
          still open to input.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s also one of several long-range transportation bets
          happening at once, alongside the Boring Company&rsquo;s{" "}
          <Link
            href="/guides/vegas-loop-downtown-las-vegas-tunnel-expansion"
            className={linkCls}
          >
            Vegas Loop
          </Link>
          , which is ultimately aimed at linking downtown, the Strip and the
          airport, and the RTC&rsquo;s{" "}
          <Link
            href="/guides/maryland-parkway-red-line-rtc-las-vegas"
            className={linkCls}
          >
            Maryland Parkway Red Line
          </Link>
          . If you&rsquo;re new here or thinking about the move, our{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          covers the bigger picture.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          LVINIT hasn&rsquo;t photographed the terminals for this story, and
          the airport&rsquo;s renderings belong to the airport, so there are
          no images here rather than borrowed ones. We&rsquo;ll update this
          page when cost, timing or the Terminal 3 name is announced.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Harry Reid International
            Airport / Clark County Department of Aviation</span>, &ldquo;Next
            Era LAS: Airport Unveils Initial Modernization Designs and Invites
            Community Feedback,&rdquo; Dec. 15, 2026.{" "}
            <a
              href={RELEASE_URL}
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              harryreidairport.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Harry Reid International
            Airport</span>, Next Era LAS program page.{" "}
            <a
              href={PROGRAM_URL}
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              harryreidairport.com/las-modernization
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County Board of County
            Commissioners</span>, Dec. 15, 2026 meeting, agenda item 56
            (Department of Aviation presentation on the LAS Modernization
            Plan).{" "}
            <a
              href="https://clark.legistar.com/MeetingDetail.aspx?ID=1457264&GUID=7F910AFD-5684-4D91-B81A-0A1A8A2E2C62"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              clark.legistar.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;What&rsquo;s
            next for Harry Reid Airport Terminal 1 as congestion projections
            loom by 2033,&rdquo; June 16, 2026.{" "}
            <a
              href="https://www.fox5vegas.com/2026/06/17/whats-next-harry-reid-airport-terminal-1-congestion-projections-loom-by-2033/"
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
