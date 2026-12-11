import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / SUMMERLIN: the Clark County CC-215 Beltway /
// Summerlin Parkway interchange rebuild and the Thu Dec 17, 2026 shift of the
// westbound Summerlin Pkwy on-ramp to northbound CC-215. Built by the LVINIT
// Daily Publisher (2026-12-11) from the Local Radar primary assignment
// LR-CC215-SUMMERLIN-PKWY-INTERCHANGE-RAMP-SHIFT (handoff 2026-12-11T02:45Z,
// i.e. Thu Dec 10 ~6:45 p.m. PT).
//
// FACT DISCIPLINE (all re-read 2026-12-11):
// - PRIMARY: Clark County project page "CC 215 & Summerlin Pkwy Interchange":
//   "Upcoming Ramp Shift - Thursday, 12/17/26"; weekly look-aheads; FixIt
//   Clark County app / InTheWorks@ClarkCountyNV.gov.
// - PRIMARY: Ramp exhibit PDF: Thursday, December 17; westbound Summerlin
//   Parkway on-ramp to CC-215 northbound; current ramp to close; traffic to
//   shift onto new ramp alignment; follow signage; work subject to change.
// - PRIMARY: Project sheet / notice of construction PDF: interchange
//   reconstructed; roadway improvements, ramp reconfiguration and new ramps,
//   widening of the existing Summerlin Pkwy bridge, new roadway and trail
//   bridges, retaining walls, storm drainage, curbs, gutters, sidewalks,
//   streetlighting, signal and utility work. Las Vegas Paving; $130,000,000.00;
//   start Monday Feb 10, 2025; expected contract duration 1,100 days; day
//   shift Mon-Fri 7am-3:30pm, night shift Sun-Thu 9pm-5am; message boards
//   before traffic-control changes; access to residences maintained; CCPW
//   general line (702) 455-6000; cost/schedule are best estimates.
// - PRIMARY: Week of Dec 13 look-ahead PDF (24/7 restrictions as listed in
//   the "This week" section below) and Dec 13-Jan 8 monthly look-ahead PDF
//   (work locations and activities).
// - SUPPORTING (attributed): News 3 / KSNV, Sara Sullivan, Dec 10, 2026:
//   early morning Dec 17; old ramp permanently closes; new ramp slightly east
//   opens same day; flyover from SB CC-215 to EB Summerlin Pkwy; three trail
//   bridges extending the City of Las Vegas trail across CC-215.
// OMITTED ON PURPOSE (unresolved / mustNotClaim): an exact switch time (only
//   "early morning" attributed to News 3); any completion date (1,100 days is
//   described only as "roughly three years"); opening dates for the flyover
//   and trail bridges; travel-time savings.
// IMAGERY: no first-party photo of the interchange exists in the image
//   library or repo, and no morning media was added. Card uses a generated
//   editorial cover; hero is photoless. County exhibit is NOT used as LVINIT
//   imagery. No image-library usage records apply.
//   node scripts/generate-guide-cover.mjs --slug summerlin-parkway-215-interchange-ramp-shift-las-vegas \
//     --category "Local Feature" --subject "215 / Summerlin Pkwy Ramp" \
//     --out summerlin-parkway-215-ramp-shift-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/summerlin-parkway-215-interchange-ramp-shift-las-vegas";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SRC = {
  county:
    "https://www.clarkcountynv.gov/government/departments/public_works_department/cc_215___summerlin_pkwy_interchange.php",
  exhibit:
    "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:91890485-bfef-4a07-bc3e-6e939745a269/original/as/Ramp-New-Alignment-Exhibit-(1).pdf",
  sheet:
    "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:55b615de-1822-4ee5-b3a1-fea1dd2039a8/original/as/ccpw-215-summerlin-parkway-project-sheet-notice-of-construction-english.pdf",
  week13:
    "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:cab7981f-67bd-4c51-b299-4a15582a615e/original/as/CC215-Summerlin-Wk1-LookAhead-December-13.pdf",
  monthly:
    "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:c5a8c44b-d03d-4ea1-99ea-c9fa475247b4/original/as/CC215-Summerlin-Monthly-LookAhead-Dec-13-Jan-8.pdf",
  news3:
    "https://news3lv.com/news/local/summerlin-parkway-westbound-on-ramp-to-cc-215-north-closes-dec-17-new-ramp-opens",
};

const TITLE =
  "The Summerlin Parkway Ramp to the Northbound 215 Moves Dec. 17: What's Changing at the Interchange";

const meta: StoryMeta = {
  title: "Summerlin Pkwy to 215 North Ramp Moves Dec. 17 | Interchange Rebuild | LVINIT",
  headline: TITLE,
  description:
    "On Thursday, Dec. 17, Clark County closes the old westbound Summerlin Parkway on-ramp to the northbound 215 and moves traffic to a new ramp just east of it. What changes, what the $130 million interchange rebuild is building, and how to keep up with closures.",
  path: PATH,
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "215 / Summerlin Pkwy Ramp Shift", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function SummerlinParkwayRampShiftPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "If you head west on Summerlin Parkway and take the 215 north, your ramp changes next Thursday. The old one closes and a new one opens just east of it, part of the $130 million rebuild of the whole interchange.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's changing in and around Summerlin.",
        stories: [
          {
            name: "Summerlin",
            href: "/neighborhoods/summerlin",
            category: "Neighborhood",
            dek: "What Summerlin is actually like to live in, village by village.",
          },
          {
            name: "Summerlin Parkway Trail",
            href: "/guides/summerlin-parkway-trail-summerlin-las-vegas",
            category: "Local Feature",
            dek: "The trail along the parkway that the new bridges will connect to.",
          },
          {
            name: "Beltway Trail Under Charleston",
            href: "/guides/beltway-trail-charleston-undercrossing-summerlin-las-vegas",
            category: "Local Feature",
            dek: "The new trail tunnels at the 215 and Charleston, one exit south.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about living in Summerlin?",
        body:
          "Commutes and freeway access matter more than most people expect when they pick a neighborhood. If you want the honest version of how getting around Summerlin really works, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Here's the change: on Thursday, Dec. 17, Clark County closes the current westbound Summerlin Parkway on-ramp to the northbound 215 and shifts traffic onto a new ramp alignment just east of it. Same destination, slightly different spot to get on. It's one step in the county's roughly three-year, $130 million rebuild of the 215 and Summerlin Parkway interchange, the main way in and out of a big chunk of Summerlin. Here's what to expect and what the rest of the project is building."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">When:</span> Thursday,
            Dec. 17, 2026. News 3 reports the switch happens in the early
            morning; the county hasn&rsquo;t posted an exact time.
          </li>
          <li>
            <span className="text-lvinit-black">Which ramp:</span> westbound
            Summerlin Parkway to the northbound 215 (toward Lake Mead
            Boulevard and the northwest).
          </li>
          <li>
            <span className="text-lvinit-black">What happens:</span> the
            current ramp closes and traffic moves onto a new ramp alignment.
            News 3 says the new ramp sits slightly east of the old one and
            opens the same day, so you don&rsquo;t lose access to the 215
            north.
          </li>
          <li>
            <span className="text-lvinit-black">What to do:</span> follow the
            new signs. The county&rsquo;s{" "}
            <a href={SRC.exhibit} className={extCls} target="_blank" rel="noopener noreferrer">
              ramp exhibit
            </a>{" "}
            says exactly that, and notes the work is subject to change.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Why this ramp matters">
        <p className="text-body-lg text-lvinit-warmgray">
          Summerlin Parkway is how a lot of{" "}
          <Link href="/neighborhoods/summerlin" className={linkCls}>
            Summerlin
          </Link>{" "}
          gets to and from the rest of the valley. The interchange where it
          meets the 215, between Far Hills Avenue and Lake Mead Boulevard, is
          the hinge. If you live in the northern Summerlin villages, or you
          use the 215 to get to Centennial Hills, Skye Canyon or the
          northwest, this ramp is probably part of your routine.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          News 3 describes the change as permanent: the old ramp doesn&rsquo;t
          come back. The first few days after any ramp shift are when people
          miss turns, so give yourself a little extra time that week and
          watch for the message boards. The county says it places them ahead
          of traffic-control changes.
        </p>
      </StorySection>

      <StorySection heading="What the $130 million rebuild is building">
        <p className="text-body-lg text-lvinit-warmgray">
          The ramp shift is one piece of a much bigger job. Per the
          county&rsquo;s{" "}
          <a href={SRC.sheet} className={extCls} target="_blank" rel="noopener noreferrer">
            notice of construction
          </a>
          , the whole interchange is being reconstructed: reconfigured ramps
          and new ones, a wider Summerlin Parkway bridge, new roadway and
          trail bridges, retaining walls, storm drainage, sidewalks, streetlights,
          traffic signals and utility work.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Two pieces stand out for everyday drivers and trail users. According
          to{" "}
          <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
            News 3
          </a>
          , the project adds a flyover ramp from the southbound 215 to
          eastbound Summerlin Parkway, and three new trail bridges carrying the
          City of Las Vegas trail across the 215. If you walk or ride the{" "}
          <Link href="/guides/summerlin-parkway-trail-summerlin-las-vegas" className={linkCls}>
            Summerlin Parkway Trail
          </Link>
          , that&rsquo;s the part to watch. Neither is open yet, and the
          county hasn&rsquo;t published opening dates for them.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Contractor:</span> Las Vegas
            Paving.
          </li>
          <li>
            <span className="text-lvinit-black">Contract:</span>{" "}
            $130,000,000.
          </li>
          <li>
            <span className="text-lvinit-black">Started:</span> Monday,
            Feb. 10, 2025.
          </li>
          <li>
            <span className="text-lvinit-black">Length:</span> the county
            lists an expected contract duration of 1,100 days, roughly three
            years. It hasn&rsquo;t posted a completion date, and it calls its
            cost and schedule figures best estimates.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Closures to expect around the switch">
        <p className="text-body-lg text-lvinit-warmgray">
          The county posts a weekly lane-restriction sheet. The{" "}
          <a href={SRC.week13} className={extCls} target="_blank" rel="noopener noreferrer">
            one for the week of Dec. 13
          </a>{" "}
          (the week the ramp moves) lists these 24/7 restrictions:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Westbound Summerlin
            Parkway</span> from Anasazi Drive to the on-ramp for the
            southbound 215: one lane open.
          </li>
          <li>
            <span className="text-lvinit-black">215 northbound,</span> Far
            Hills Avenue to Lake Mead Boulevard: one lane and the shoulder
            closed.
          </li>
          <li>
            <span className="text-lvinit-black">215 southbound,</span> Lake
            Mead to Summerlin Parkway: one lane and the shoulder closed. From
            Summerlin Parkway to Far Hills: two lanes and the shoulder closed.
          </li>
          <li>
            <span className="text-lvinit-black">Traffic shifts</span> in both
            directions on the 215 between Far Hills and Lake Mead.
          </li>
          <li>
            <span className="text-lvinit-black">Far Hills Avenue
            northbound on-ramp:</span> access to the northbound 215 is
            detoured.
          </li>
          <li>
            <span className="text-lvinit-black">Northbound 215 off-ramp to
            Summerlin Parkway:</span> running on a temporary ramp.
          </li>
          <li>
            <span className="text-lvinit-black">The trail</span> between Far
            Hills Avenue and Summerlin Parkway is detoured.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Crews work a day shift Monday through Friday, 7 a.m. to 3:30 p.m.,
          and a night shift Sunday through Thursday, 9 p.m. to 5 a.m. Through
          early January, the county&rsquo;s{" "}
          <a href={SRC.monthly} className={extCls} target="_blank" rel="noopener noreferrer">
            monthly look-ahead
          </a>{" "}
          lists earthwork, abutment excavation, retaining walls and bridge
          construction and widening. These sheets change week to week, so
          check the current one before you rely on it.
        </p>
      </StorySection>

      <StorySection heading="Two projects on the same stretch">
        <p className="text-body-lg text-lvinit-warmgray">
          Just south of here, the county is also widening the 215 between
          Charleston Boulevard and Far Hills Avenue. So if the whole west side
          of the beltway past Summerlin feels like one long work zone right
          now, that&rsquo;s because it mostly is. One exit down, the new{" "}
          <Link
            href="/guides/beltway-trail-charleston-undercrossing-summerlin-las-vegas"
            className={linkCls}
          >
            Beltway Trail tunnels under Charleston
          </Link>{" "}
          are already open. Our{" "}
          <Link href="/neighborhoods/summerlin" className={linkCls}>
            Summerlin guide
          </Link>{" "}
          keeps a running list of what&rsquo;s under construction across the
          community.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          My take: this is the price of Summerlin still growing. When it&rsquo;s
          done, the interchange should handle more cars and give people on
          foot and bike a real way across the 215. Until then, plan around it
          and budget a few extra minutes. If you&rsquo;re weighing a move
          here, the{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          covers how commutes and freeways shape where people end up living.
        </p>
      </StorySection>

      <StorySection muted heading="How to get updates">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Project page and weekly
            closures:</span>{" "}
            <a href={SRC.county} className={extCls} target="_blank" rel="noopener noreferrer">
              Clark County CC-215 &amp; Summerlin Pkwy Interchange
            </a>
            .
          </li>
          <li>
            <span className="text-lvinit-black">Questions:</span> email{" "}
            <a href="mailto:InTheWorks@ClarkCountyNV.gov" className={extCls}>
              InTheWorks@ClarkCountyNV.gov
            </a>
            , use the FixIt Clark County app, or call Clark County Public
            Works at 702-455-6000.
          </li>
          <li>
            <span className="text-lvinit-black">Real-time traffic:</span> News
            3 notes that schedules can change on short notice and suggests
            checking a navigation app before you go.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The exact time of the
            switch.</span> The county gives only the date. News 3 says early
            morning.
          </li>
          <li>
            <span className="text-lvinit-black">A finish date.</span> The
            county lists a 1,100-day contract but no completion date.
          </li>
          <li>
            <span className="text-lvinit-black">When the flyover and trail
            bridges open.</span> No dates have been published.
          </li>
          <li>
            <span className="text-lvinit-black">Travel-time savings.</span>{" "}
            I haven&rsquo;t seen a county estimate, so I&rsquo;m not going to
            guess at one.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County Public
            Works</span>, CC 215 &amp; Summerlin Pkwy Interchange project
            page.{" "}
            <a href={SRC.county} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Upcoming
            Ramp Shift exhibit, Thursday, Dec. 17.{" "}
            <a href={SRC.exhibit} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Notice of
            Road Construction: CC-215 Beltway/Summerlin Parkway Interchange
            Project.{" "}
            <a href={SRC.sheet} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Lane
            Restrictions and Closures, week of Dec. 13.{" "}
            <a href={SRC.week13} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Upcoming
            Work, Dec. 13 to Jan. 8.{" "}
            <a href={SRC.monthly} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 (KSNV)</span>,
            &ldquo;Summerlin Parkway westbound on-ramp to CC-215 north closes
            Dec. 17, new ramp opens&rdquo;, Dec. 10, 2026.{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              news3lv.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
