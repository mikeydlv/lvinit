import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEIGHBORHOODS & LIVING / SCHOOLS & GROWTH (EAST LAS VEGAS): CCSD proposes a
// new K.O. Knudson Middle School on the East St. Louis Avenue swing campus
// (City of Las Vegas case 26-0518, Planning Commission Dec. 8, 2026).
// Built by the LVINIT Daily Publisher (2026-12-07) from the Local Radar primary
// assignment LR-KO-KNUDSON-MIDDLE-SCHOOL-REPLACEMENT-ST-LOUIS (handoff
// 2026-12-07T02:00Z, i.e. Sun Dec 6 ~6 p.m. PT).
//
// FACT DISCIPLINE (all read 2026-12-07):
// - PRIMARY: Dec. 8, 2026 Planning Commission agenda, item 31: 26-0518,
//   applicant CCSD - Facility Services, owner CCSD; 8.18 acres at 2625 E.
//   St. Louis Ave (APN 162-01-301-001); C-V (Civic) zone; Ward 3 (Diaz);
//   31a SDR1 site development plan review for a three-story, 195,900 sq ft
//   school; 31b MSP1 master sign plan. Staff recommends APPROVAL.
// - PRIMARY: Dec. 8 PC packet, agenda memo, conditions and staff report for
//   26-0518 (packet pp. 823-844): "May go to City Council on: 01/20/2027 OR
//   May be Final Action (Unless Appealed Within 10 Days)"; 7 neighborhood
//   associations notified, 431 notices mailed, 0 protests, 0 approvals.
//   One-to-three-story, 195,900 sq ft middle school to replace and relocate
//   KO Knudson MS from 2400 Atlantic St (built 1961, "its infrastructure has
//   deteriorated"). Site now a swing campus: 42 portables, admin offices,
//   restrooms; Adult Education Office and Seigle Diagnostic Center on the
//   east side; buildings relocated as needed, entire site cleared. Four
//   buildings clustered in the center (A: 2-story library/admin/gym; B:
//   2-story fine arts + technology classrooms; C: 3-story; D: 1-story student
//   activity center). Right-in/right-out driveways on St. Louis and Atlantic;
//   one-way circulation; full-block median on St. Louis (Atlantic to Cherry)
//   to restrict left turns; Cherry Lane driveway for buses and service
//   vehicles, bus pick-up separate from parent drop-off. Median on Atlantic
//   (St. Louis to Hoyt) + bulb-out at Hoyt; new wired school-zone flashers.
//   10-ft attached shared-use trail on the north side of St. Louis. 24
//   classrooms, 93 parking spaces (72 required). Up to four future portables
//   shown on the site plan, "not known when or even if". Middle schools
//   normally need ~20 acres; vacant land meeting criteria is scarce here.
//   Six-foot chain-link along the north line next to existing block walls,
//   plus a tree buffer. Adjacent R-1 homes north/east/west, state office
//   buildings south. Animated LED wall signs off 9 p.m.-6 a.m. Traffic:
//   +2,801 daily trips, 894 AM peak-hour trips, based on 1,334-student
//   capacity; St. Louis ~60% -> ~84% of capacity, Atlantic ~21% -> ~44%;
//   staff says this conservatively applies all traffic to each street.
//   A full Traffic Impact Analysis is required before permits. Voluntary
//   neighborhood meeting scheduled Nov. 30, 2026, 6 p.m., Library Room of KO
//   Knudson Academy of the Arts, 2400 Atlantic St. The swing campus civil
//   plans (CCSD East St. Louis Portable Complex) got final inspection
//   12/29/21. Approval void after two years unless exercised.
// OMITTED ON PURPOSE (unresolved / must not claim): the Dec. 8 outcome
//   (article publishes the day before; framed as proposed); any construction
//   start, opening year or cost; the fate of the old 2400 Atlantic campus;
//   where swing-campus students go once the site is cleared; 1,334 is NOT
//   enrollment. The staff report's one-line description of Building C
//   ("primarily administrative") conflicts with its "Learning Communities"
//   label elsewhere, so the article only calls it the three-story building.
//   No CCSD budget/pause context (not verified from a primary source today).
// IMAGERY: no first-party photo of either campus or St. Louis Ave exists in
//   the image library or repo; no morning media was added. Card uses a
//   generated editorial cover; hero is photoless. No image-library usage
//   records apply.
//   node scripts/generate-guide-cover.mjs --slug ko-knudson-middle-school-new-campus-st-louis-avenue \
//     --category "Local Feature" --subject "Knudson Middle School" \
//     --out ko-knudson-middle-school-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/ko-knudson-middle-school-new-campus-st-louis-avenue-las-vegas";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const PC_AGENDA = "https://lasvegas.primegov.com/Public/CompiledDocument/62793";
const PC_PACKET = "https://lasvegas.primegov.com/Public/CompiledDocument/62792";

const TITLE =
  "K.O. Knudson Middle School Could Get a New Campus on St. Louis Avenue. Here's What CCSD Is Proposing";

const meta: StoryMeta = {
  title: "New K.O. Knudson Middle School Proposed on St. Louis Ave | LVINIT",
  headline: TITLE,
  description:
    "CCSD wants to replace the 1961 K.O. Knudson Middle School with a new 195,900-square-foot campus on the East St. Louis Avenue swing campus. What's planned, what it means for traffic, and what the Dec. 8 Planning Commission hearing decides.",
  path: PATH,
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "New K.O. Knudson Middle School", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function KnudsonMiddleSchoolNewCampusPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Neighborhoods & Living",
        headline: TITLE,
        subheadline:
          "The Clark County School District wants to clear the portable-classroom swing campus at 2625 E. St. Louis Ave. and build a new middle school there to replace the Knudson campus on Atlantic Street. City staff recommend approval. The Planning Commission hears it Tuesday, Dec. 8.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on schools and change on the east side.",
        stories: [
          {
            name: "CCSD's $3.7B School Plan",
            href: "/guides/ccsd-facility-master-plan-school-consolidations-las-vegas",
            category: "Local Feature",
            dek: "Which Las Vegas schools the district's draft plan would consolidate, rebuild or renovate.",
          },
          {
            name: "The Desert Pines Redevelopment",
            href: "/guides/desert-pines-golf-course-redevelopment-east-las-vegas",
            category: "Local Feature",
            dek: "What's planned for the former golf course in east Las Vegas.",
          },
          {
            name: "Gholson Landing",
            href: "/guides/gholson-landing-affordable-housing-east-las-vegas",
            category: "Local Feature",
            dek: "New affordable housing on the east side, explained.",
          },
        ],
      }}
      ctas={{
        heading: "Weighing a move to the east side?",
        body:
          "School plans change, and a proposal isn't a finished building. If you're looking at central or east Las Vegas, ask me what's actually built, what's approved and what's still a proposal. I'll give you the straight answer.",
      }}
    >
      <StoryLede
        kicker="Neighborhoods & Living"
        lead="If you live in central east Las Vegas, you may have driven past the fenced lot of portable classrooms at St. Louis Avenue and Atlantic Street. That's a CCSD swing campus, where students go while their own schools are rebuilt. Now the district wants to turn it into something permanent: a brand-new K.O. Knudson Middle School, replacing the campus on Atlantic Street that opened in 1961. The City of Las Vegas Planning Commission takes it up on Tuesday, Dec. 8, 2026. Here's what's proposed, what it would change on the surrounding streets, and what's still unknown."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> a new one-to-three-story,
            195,900-square-foot middle school on 8.18 acres at 2625 E. St.
            Louis Ave., at the northeast corner of St. Louis Avenue and
            Atlantic Street. City case 26-0518.
          </li>
          <li>
            <span className="text-lvinit-black">Why:</span> it would replace
            and relocate K.O. Knudson Middle School from 2400 Atlantic St. The
            city staff report says that campus was built in 1961 and
            &ldquo;its infrastructure has deteriorated.&rdquo;
          </li>
          <li>
            <span className="text-lvinit-black">Where it stands:</span>{" "}
            proposed, not approved. City staff recommend approval. The
            Planning Commission hears it Dec. 8. Its decision can be final
            unless appealed within 10 days, or the case can go to the City
            Council on Jan. 20, 2027.
          </li>
          <li>
            <span className="text-lvinit-black">What&rsquo;s not in the
            record:</span> a construction start, an opening year or a cost.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What would be built">
        <p className="text-body-lg text-lvinit-warmgray">
          The site plan clusters four buildings in the middle of the
          property, pulled as far from the neighboring houses as the lot
          allows:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Building A</span>, two
            stories: the library, administrative offices and a gymnasium.
          </li>
          <li>
            <span className="text-lvinit-black">Building B</span>, two
            stories: fine arts and technology classrooms. It connects to
            Building A on the second floor.
          </li>
          <li>
            <span className="text-lvinit-black">Building C</span>, three
            stories, set between the others.
          </li>
          <li>
            <span className="text-lvinit-black">Building D</span>, one story:
            a student activity center.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The staff report counts 24 classrooms and 93 parking spaces, more
          than the 72 the code requires. The site plan also shows where four
          portable classrooms could go later, though the report says
          it&rsquo;s &ldquo;not known when or even if&rdquo; they&rsquo;d be
          needed.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          A sign plan comes with it: two low monument signs at the corners,
          building signs, and two 32-square-foot animated LED message boards
          for school announcements. CCSD says it will switch those off
          between 9 p.m. and 6 a.m., and the conditions of approval would
          require it.
        </p>
      </StorySection>

      <StorySection heading="It's a tight fit, and the city knows it">
        <p className="text-body-lg text-lvinit-warmgray">
          This is the most interesting part of the staff report. According
          to the city, middle schools normally need about a 20-acre site.
          This one is 8.18 acres, and staff say vacant land that meets the
          district&rsquo;s criteria in this part of town is scarce.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          That&rsquo;s why the project needs a major review. It doesn&rsquo;t
          meet several standards for building next to houses, including how
          far the gym and the three-story building sit from the homes to the
          north, narrower landscape strips along Cherry Lane and Atlantic
          Street, and fewer loading spaces than required. Parking-lot trees
          are limited for security reasons.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Along the north property line, where the site backs up to
          backyards, CCSD proposes six-foot chain-link fencing next to the
          neighbors&rsquo; existing block walls, plus a row of trees in an
          eight-foot landscape buffer. Staff concluded the deviations come
          mainly from the small lot and won&rsquo;t harm the neighbors, and
          recommended approval with conditions.
        </p>
      </StorySection>

      <StorySection muted heading="What changes on St. Louis, Atlantic and Cherry">
        <p className="text-body-lg text-lvinit-warmgray">
          If you drive these streets every day, this is the section that
          matters. The plan and the city&rsquo;s conditions would:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Make the driveways
            right-in, right-out</span> on St. Louis Avenue and Atlantic
            Street, with one-way traffic through the parking lot.
          </li>
          <li>
            <span className="text-lvinit-black">Add a median on St.
            Louis</span> for the full block between Atlantic Street and
            Cherry Lane, to stop left turns.
          </li>
          <li>
            <span className="text-lvinit-black">Add a median on
            Atlantic</span> from St. Louis to Hoyt Avenue, plus a bulb-out on
            the east side of Atlantic at Hoyt.
          </li>
          <li>
            <span className="text-lvinit-black">Put buses on Cherry
            Lane.</span> A restricted driveway there would serve buses and
            service vehicles, with bus pick-up kept separate from parent
            drop-off.
          </li>
          <li>
            <span className="text-lvinit-black">Extend the school zone</span>{" "}
            on St. Louis with new wired school-zone flashers.
          </li>
          <li>
            <span className="text-lvinit-black">Add a 10-foot shared-use
            trail</span> along the north side of St. Louis Avenue.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          On traffic, the city&rsquo;s preliminary estimate is about 2,801
          added trips a day and roughly 894 in the morning peak hour, based
          on a school capacity of 1,334 students. That&rsquo;s a design
          capacity for the traffic math, not a projected enrollment. The
          city estimates St. Louis Avenue would go from about 60% to about
          84% of its capacity, and Atlantic Street from about 21% to about
          44%. Staff note those numbers are conservative because they assign
          all of the school&rsquo;s traffic to each street. CCSD still has to
          get a full traffic study approved before it can pull permits.
        </p>
      </StorySection>

      <StorySection heading="What happens to the swing campus">
        <p className="text-body-lg text-lvinit-warmgray">
          Today the site holds 42 portable classrooms, administrative
          offices and restrooms. City records show the site work for the
          &ldquo;CCSD East St. Louis Portable Complex&rdquo; passed final
          inspection in December 2021. The east side
          of the property also has CCSD&rsquo;s Adult Education Office and
          the Seigle Diagnostic Center.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Per the staff report, buildings on the swing campus would be
          relocated as needed and the entire site cleared for the new
          school. The report doesn&rsquo;t say where those offices or future
          swing-campus students would go, or when.
        </p>
      </StorySection>

      <StorySection muted heading="Why this matters if you live here">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">A new school in an older
            neighborhood.</span> This is a replacement for a 1961 school,
            built in an established part of the city rather than on open
            desert at the edge of the valley.
          </li>
          <li>
            <span className="text-lvinit-black">Your commute pattern may
            change.</span> Medians mean no more left turns into or across
            that block of St. Louis, and Atlantic between St. Louis and Hoyt
            would change too.
          </li>
          <li>
            <span className="text-lvinit-black">It follows the district-wide
            plan.</span> If you read our breakdown of{" "}
            <Link
              href="/guides/ccsd-facility-master-plan-school-consolidations-las-vegas"
              className={linkCls}
            >
              CCSD&rsquo;s draft facility master plan
            </Link>
            , this is what one of those rebuild decisions looks like once it
            reaches a city zoning hearing.
          </li>
          <li>
            <span className="text-lvinit-black">The east side keeps
            changing.</span> Between the{" "}
            <Link
              href="/guides/desert-pines-golf-course-redevelopment-east-las-vegas"
              className={linkCls}
            >
              Desert Pines redevelopment
            </Link>{" "}
            and{" "}
            <Link
              href="/guides/unrivaled-sports-park-freedom-park-east-las-vegas"
              className={linkCls}
            >
              the sports park planned at Freedom Park
            </Link>
            , a lot of public investment is landing in this part of the
            valley. If you&rsquo;re new to town, our{" "}
            <Link href="/guides/moving-to-las-vegas" className={linkCls}>
              Moving to Las Vegas guide
            </Link>{" "}
            explains how the valley fits together.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          One practical note: school assignments in Clark County come from
          CCSD&rsquo;s zoning, not from how close a campus is. If
          you&rsquo;re buying or renting with a specific school in mind,
          check the address with CCSD directly.
        </p>
      </StorySection>

      <StorySection heading="How to weigh in">
        <p className="text-body-lg text-lvinit-warmgray">
          The case is item 31 on the City of Las Vegas Planning Commission
          agenda for Tuesday, Dec. 8, 2026, as a public hearing. The city
          mailed 431 notices and notified seven neighborhood associations; as
          of the packet, it had received no protests and no letters of
          support. CCSD also scheduled a voluntary neighborhood meeting for
          Nov. 30 at the current Knudson campus. The site is in Ward 3,
          represented by Councilwoman Olivia Diaz.
        </p>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The Dec. 8 vote.</span> This
            story runs the day before the hearing, so everything here is a
            proposal until the commission acts.
          </li>
          <li>
            <span className="text-lvinit-black">When it would open, or
            cost.</span> Neither is in the city record, so I&rsquo;m not
            guessing.
          </li>
          <li>
            <span className="text-lvinit-black">The old Atlantic Street
            campus.</span> The city documents don&rsquo;t say what CCSD plans
            for 2400 Atlantic St. once the school moves.
          </li>
          <li>
            <span className="text-lvinit-black">Photos.</span> I haven&rsquo;t
            shot either campus for LVINIT yet, so this story runs without
            photography rather than with a stand-in.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission agenda, Dec. 8, 2026, item 31 (26-0518).{" "}
            <a href={PC_AGENDA} className={extCls} target="_blank" rel="noopener noreferrer">
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission meeting packet, Dec. 8, 2026: agenda memo,
            conditions and staff report for 26-0518 [SDR1 and MSP1] (large
            PDF).{" "}
            <a href={PC_PACKET} className={extCls} target="_blank" rel="noopener noreferrer">
              lasvegas.primegov.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
