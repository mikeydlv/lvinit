import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / TRANSPORTATION (HENDERSON): the proposed I-215
// Westbound Widening, Stephanie Street to I-11 (City of Henderson with NDOT).
// Built by the LVINIT Daily Publisher (2026-12-08) from the Local Radar primary
// assignment LR-I215-WB-WIDENING-STEPHANIE-I11-HENDERSON (handoff
// 2026-12-08T02:05Z, i.e. Mon Dec 7 ~6 p.m. PT).
//
// FACT DISCIPLINE (all re-read 2026-12-08 on 215stephanietoi11.com):
// - Site title "I-215 Westbound Widening, Stephanie Street to I-11"; Virtual
//   Public Meeting December 7, 2026 - January 15, 2027; (c)2026 City of
//   Henderson; City of Henderson and NDOT logos.
// - Mainline: adds a single westbound general-purpose lane; constructs an
//   auxiliary lane between Gibson Rd. and Stephanie St. on and off-ramps.
// - Off-ramps: widen westbound off-ramps to two lanes at Stephanie St and
//   Gibson Rd.
// - Ramps: I-11 northbound to I-215 westbound restriped to two continuous
//   lanes; Lake Mead Pkwy to I-215 westbound widened to two continuous lanes.
// - Sound walls graphic (subject to change): proposed new walls on the
//   westbound (north) side on both sides of Gibson Rd, between the freeway
//   and the homes off Wigwam Pkwy; existing walls shown on the south side.
// - LED lighting: high-mast LED lights proposed along I-215 between
//   Stephanie St and I-11.
// - Purpose and need: congestion has shifted east toward the Henderson
//   Interchange; closely spaced ramps create weaving conflicts.
// - History: 2022 NDOT Henderson Interchange EA; 2024 Henderson 215 Project
//   (Pecos Rd to Stephanie St) CE, construction complete Q2 2028; this
//   project state funded, no federal funds.
// - Schedule graphic (subject to change): design spring 2026 into 2028;
//   public meeting 1 December 2026; public meeting 2 spring 2027;
//   construction summer 2027 to expected completion winter 2028.
// - How to comment: until 5 p.m. Friday, January 15; in person Dec. 10,
//   2026, 5-7 p.m. (5 open house, 5:30 presentation and Q&A), Henderson
//   Multigenerational Center Rooms A/B, 250 S. Green Valley Pkwy, 89012;
//   email info@215stephanietoi11.com; website comment form; mail to City of
//   Henderson c/o Cassie W, 1301 N. Green Valley Pkwy #200, Henderson 89074.
//   Phone 702.938.5406 (site header).
// OMITTED ON PURPOSE (unresolved): cost; which agency contracts the
//   construction; NEPA document type for this phase; closures/detours.
// IMAGERY: no morning media for this assignment. Hero is Mikey's own Aug. 26,
//   2026 drone still from the Media/Henderson/215 folder
//   (henderson-freeway-interchange-retail-center-aerial.jpg, no prior usage).
//   Its exact interchange is not confirmed, so the copy presents it as I-215
//   in Henderson, not as the Stephanie-to-I-11 stretch. The official project
//   graphics are linked, not copied.
// ---------------------------------------------------------------------------

const PATH = "/guides/i-215-westbound-widening-stephanie-to-i-11-henderson";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SITE = "https://215stephanietoi11.com";
const SRC = {
  home: `${SITE}/`,
  history: `${SITE}/vpm1-project-history/`,
  purpose: `${SITE}/vpm1-purpose-and-need/`,
  mainline: `${SITE}/vpm1-i-215-mainline-widening/`,
  ramps: `${SITE}/vpm1-ramp-modifications/`,
  offRamps: `${SITE}/vpm1-off-ramp-improvements/`,
  soundWalls: `${SITE}/vpm1-sound-walls/`,
  lighting: `${SITE}/vpm1-led-lighting-improvements/`,
  schedule: `${SITE}/vpm1-project-schedule/`,
  comment: `${SITE}/vpm1-how-to-comment/`,
};

const HERO = "/images/editorial/henderson-freeway-interchange-retail-center-aerial.jpg";
const HERO_ALT =
  "Drone view of I-215 in Henderson with an overpass, fresh grading along the freeway shoulders, a retail center and neighborhoods, and mountains on the horizon.";

const TITLE =
  "I-215 Through Henderson Could Get Another Westbound Lane From Stephanie to I-11. Here's the Plan";

const meta: StoryMeta = {
  title: "I-215 Westbound Widening, Stephanie St to I-11 in Henderson | LVINIT",
  headline: TITLE,
  description:
    "Henderson and NDOT want to add a westbound lane on I-215 between Stephanie Street and I-11, widen ramps at Gibson, Stephanie and Lake Mead Parkway, and build sound walls near Gibson. What's planned, the 2027-2028 timeline, and how to comment by Jan. 15.",
  path: PATH,
  image: HERO,
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Henderson", path: "/neighborhoods/henderson" },
    { name: "I-215 Westbound Widening", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function I215WestboundWideningHendersonPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The City of Henderson, working with NDOT, is proposing a new westbound lane, wider ramps and new sound walls on I-215 between Stephanie Street and the I-11 interchange. It's still in design. An in-person meeting is Thursday, Dec. 10, and comments are open until Jan. 15.",
        image: HERO,
        imageAlt: HERO_ALT,
        imageTitle: "I-215 in Henderson. Photo: LVINIT",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on Henderson and how it's changing.",
        stories: [
          {
            name: "Henderson Neighborhood Guide",
            href: "/neighborhoods/henderson",
            category: "Neighborhoods",
            dek: "How Henderson is laid out, its communities, and what's being built.",
          },
          {
            name: "Green Valley, Henderson",
            href: "/neighborhoods/henderson/green-valley",
            category: "Neighborhoods",
            dek: "The established heart of Henderson, right along this stretch of the 215.",
          },
          {
            name: "Henderson vs. Southwest Las Vegas",
            href: "/guides/henderson-vs-southwest-las-vegas",
            category: "Comparison",
            dek: "Two of the valley's most popular areas, compared honestly.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about Henderson?",
        body:
          "Commutes are one of the biggest day-to-day differences between parts of the valley. If you're weighing Green Valley, Whitney Ranch, Lake Las Vegas or anywhere else in Henderson, ask me how the drive actually works from there. I'll give you the straight answer.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you head west on the 215 out of Henderson every morning, you know the squeeze between the I-11 interchange and Stephanie Street. The City of Henderson, with the Nevada Department of Transportation, now has a plan on the table for that stretch: one more westbound lane, two-lane ramps at Stephanie, Gibson and Lake Mead Parkway, and new sound walls near Gibson Road. It's in design, not under construction, and the public comment period is open right now. Here's what's proposed, the rough timeline, and how to weigh in."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> the &ldquo;I-215
            Westbound Widening, Stephanie Street to I-11,&rdquo; a City of
            Henderson project with NDOT.
          </li>
          <li>
            <span className="text-lvinit-black">Where:</span> westbound I-215
            from the I-11 interchange to Stephanie Street, including the
            Gibson Road ramps and the ramps from northbound I-11 and Lake Mead
            Parkway.
          </li>
          <li>
            <span className="text-lvinit-black">When:</span> the project
            schedule shows construction from summer 2027 to an expected
            finish in winter 2028. The city labels that schedule &ldquo;subject
            to change.&rdquo;
          </li>
          <li>
            <span className="text-lvinit-black">Who pays:</span> the project
            site says it&rsquo;s state funded, with no federal funds.
          </li>
          <li>
            <span className="text-lvinit-black">Your say:</span> an in-person
            meeting Thursday, Dec. 10, 5 to 7 p.m., at the Henderson
            Multigenerational Center, and comments accepted until 5 p.m.
            Friday, Jan. 15, 2027.
          </li>
        </ul>
        <p className="mt-5 text-caption text-lvinit-warmgray">
          About the photo: that&rsquo;s I-215 in Henderson from LVINIT&rsquo;s
          own drone footage, shot in August 2026. It shows the corridor, not
          necessarily the exact Stephanie-to-I-11 stretch in this plan.
        </p>
      </StorySection>

      <StorySection muted heading="What's being proposed">
        <p className="text-body-lg text-lvinit-warmgray">
          The plan is entirely on the westbound side. According to the
          project&rsquo;s virtual meeting, it would:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Add one westbound
            general-purpose lane</span> on I-215 between I-11 and Stephanie
            Street.
          </li>
          <li>
            <span className="text-lvinit-black">Build an auxiliary
            lane</span> between the Gibson Road on-ramp and the Stephanie
            Street off-ramp. That&rsquo;s the extra lane that connects one
            interchange to the next, so drivers getting on and off
            aren&rsquo;t merging straight into through traffic.
          </li>
          <li>
            <span className="text-lvinit-black">Widen the westbound
            off-ramps</span> at Stephanie Street and Gibson Road to two lanes.
          </li>
          <li>
            <span className="text-lvinit-black">Restripe the northbound I-11
            ramp</span> onto westbound I-215 so it carries two continuous
            lanes.
          </li>
          <li>
            <span className="text-lvinit-black">Widen the Lake Mead Parkway
            ramp</span> onto westbound I-215 to two continuous lanes.
          </li>
          <li>
            <span className="text-lvinit-black">Add high-mast LED
            lighting</span> along I-215 between Stephanie Street and I-11.
          </li>
          <li>
            <span className="text-lvinit-black">Build new sound walls</span>{" "}
            near Gibson Road (more on that below).
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The project site has the official drawings for{" "}
          <a href={SRC.mainline} className={extCls} target="_blank" rel="noopener noreferrer">
            the mainline widening
          </a>
          ,{" "}
          <a href={SRC.ramps} className={extCls} target="_blank" rel="noopener noreferrer">
            the ramp changes
          </a>{" "}
          and{" "}
          <a href={SRC.offRamps} className={extCls} target="_blank" rel="noopener noreferrer">
            the off-ramps
          </a>
          , in English and Spanish.
        </p>
      </StorySection>

      <StorySection heading="Why this stretch">
        <p className="text-body-lg text-lvinit-warmgray">
          The city&rsquo;s{" "}
          <a href={SRC.purpose} className={extCls} target="_blank" rel="noopener noreferrer">
            purpose-and-need statement
          </a>{" "}
          is short and pretty candid: congestion has shifted east toward the
          Henderson Interchange, where I-215 meets I-11, and the ramps along
          this stretch are close together, which creates weaving conflicts.
          That&rsquo;s the traffic-engineer way of saying people are cutting
          across lanes to get on and off in a short distance.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It also fits a bigger pattern. The project site lists it as the
          next step after two earlier efforts: NDOT&rsquo;s 2022 environmental
          assessment for the Henderson Interchange, and the{" "}
          <Link href="/neighborhoods/henderson" className={linkCls}>
            Henderson 215 Project
          </Link>
          , which is already widening I-215 between Pecos Road and Stephanie
          Street and is scheduled to finish construction in the second
          quarter of 2028. In other words, the work you see west of Stephanie
          right now is one piece; this proposal would carry westbound
          improvements east to I-11.
        </p>
      </StorySection>

      <StorySection muted heading="The sound walls near Gibson Road">
        <p className="text-body-lg text-lvinit-warmgray">
          If you live along this part of the freeway, this is the detail to
          look at. The{" "}
          <a href={SRC.soundWalls} className={extCls} target="_blank" rel="noopener noreferrer">
            sound wall map
          </a>{" "}
          shows proposed new walls on the westbound (north) side of I-215,
          on both sides of Gibson Road, between the freeway and the homes off
          Wigwam Parkway. The map also shows the existing walls on the south
          side of the freeway. Like the rest of the plan, the wall locations
          are marked &ldquo;subject to change.&rdquo;
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The project site doesn&rsquo;t publish wall heights or exact
          lengths, so if you live next to one of those segments, the Dec. 10
          meeting is a good place to ask.
        </p>
      </StorySection>

      <StorySection heading="The timeline">
        <p className="text-body-lg text-lvinit-warmgray">
          The{" "}
          <a href={SRC.schedule} className={extCls} target="_blank" rel="noopener noreferrer">
            project schedule
          </a>{" "}
          is a single graphic, and here&rsquo;s what it shows:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Design:</span> started in
            spring 2026 and runs into 2028, overlapping with construction.
          </li>
          <li>
            <span className="text-lvinit-black">Public meeting 1:</span>{" "}
            December 2026 (this one).
          </li>
          <li>
            <span className="text-lvinit-black">Public meeting 2:</span>{" "}
            spring 2027.
          </li>
          <li>
            <span className="text-lvinit-black">Construction:</span> summer
            2027 to an expected completion in winter 2028.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The whole graphic is labeled &ldquo;subject to change,&rdquo; so treat
          those seasons as targets, not promises. The project hasn&rsquo;t
          published a cost, and it hasn&rsquo;t said what lane closures or
          detours construction would involve.
        </p>
      </StorySection>

      <StorySection muted heading="What it means if you live out here">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The morning drive west is
            the target.</span> Everything in the plan is westbound, so the
            biggest effect would be on trips from{" "}
            <Link href="/neighborhoods/henderson/green-valley" className={linkCls}>
              Green Valley
            </Link>
            , Whitney Ranch, Lake Las Vegas and the rest of southeast
            Henderson toward the airport, the Strip and the southwest valley.
          </li>
          <li>
            <span className="text-lvinit-black">Lake Mead Parkway and I-11
            drivers get a second lane onto the 215.</span> If you come in
            from Lake Las Vegas or Boulder City, those are the ramps that
            change.
          </li>
          <li>
            <span className="text-lvinit-black">Expect more cones before it
            gets better.</span> With the Henderson 215 Project still under
            construction to the west, a 2027 start here would mean years of
            work along the Henderson stretch of the 215.
          </li>
          <li>
            <span className="text-lvinit-black">Living next to the
            freeway?</span> Check the sound wall map and the lighting plan
            against your street.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you&rsquo;re new to the valley and trying to figure out how
          Henderson connects to everything else, our{" "}
          <Link href="/neighborhoods/henderson" className={linkCls}>
            Henderson guide
          </Link>{" "}
          walks through the freeways and communities, and the{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          covers the rest of the valley.
        </p>
      </StorySection>

      <StorySection heading="How to comment">
        <p className="text-body-lg text-lvinit-warmgray">
          Comments are accepted until{" "}
          <span className="text-lvinit-black">5 p.m. Friday, Jan. 15, 2027</span>.
          You can:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Go in person</span> on
            Thursday, Dec. 10, 2026, from 5 to 7 p.m. at the Henderson
            Multigenerational Center, Rooms A/B, 250 S. Green Valley Parkway.
            The open house starts at 5, with a presentation and Q&amp;A at
            5:30.
          </li>
          <li>
            <span className="text-lvinit-black">Use the virtual
            meeting</span> at{" "}
            <a href={SRC.home} className={extCls} target="_blank" rel="noopener noreferrer">
              215stephanietoi11.com
            </a>
            , which has a comment form on every page.
          </li>
          <li>
            <span className="text-lvinit-black">Email</span>{" "}
            <a href="mailto:info@215stephanietoi11.com" className={extCls}>
              info@215stephanietoi11.com
            </a>
            .
          </li>
          <li>
            <span className="text-lvinit-black">Mail a letter</span> to City
            of Henderson, c/o Cassie W, 1301 N. Green Valley Parkway #200,
            Henderson, NV 89074.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The project line is 702-938-5406. Full details are on the{" "}
          <a href={SRC.comment} className={extCls} target="_blank" rel="noopener noreferrer">
            how-to-comment page
          </a>
          .
        </p>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Cost.</span> The project site
            doesn&rsquo;t list one, so I&rsquo;m not guessing.
          </li>
          <li>
            <span className="text-lvinit-black">Closures and detours.</span>{" "}
            Not published yet. Expect more on that closer to construction.
          </li>
          <li>
            <span className="text-lvinit-black">Who builds it.</span> The site
            carries both the City of Henderson and NDOT names; it
            doesn&rsquo;t say which agency will manage the construction
            contract.
          </li>
          <li>
            <span className="text-lvinit-black">Final design.</span> This is
            the first of two public meetings. Lanes, ramps and walls can still
            change.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Henderson / NDOT</span>,
            I-215 Westbound Widening, Stephanie Street to I-11, virtual public
            meeting (Dec. 7, 2026 to Jan. 15, 2027): project history, purpose
            and need, mainline widening, ramp modifications, off-ramp
            improvements, sound walls, LED lighting, schedule and how to
            comment.{" "}
            <a href={SRC.home} className={extCls} target="_blank" rel="noopener noreferrer">
              215stephanietoi11.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Project history</span> (2022
            Henderson Interchange EA, 2024 Henderson 215 Project, state
            funding).{" "}
            <a href={SRC.history} className={extCls} target="_blank" rel="noopener noreferrer">
              215stephanietoi11.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">LED lighting
            improvements.</span>{" "}
            <a href={SRC.lighting} className={extCls} target="_blank" rel="noopener noreferrer">
              215stephanietoi11.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
