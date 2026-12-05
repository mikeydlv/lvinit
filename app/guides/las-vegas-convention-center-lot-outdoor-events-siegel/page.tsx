import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / RESORT CORRIDOR — Clark County approves use permits
// for outdoor events, live entertainment, parking and event-tied vehicle
// sales on a 9.96-acre paved lot at Las Vegas Blvd S and Convention Center Dr
// (UC-26-0556, Siegel LV North Strip, LLC), Dec. 2, 2026.
// Built by the LVINIT Daily Publisher (2026-12-05) from Local Radar Publisher
// Fallback #2 LR-SIEGEL-LVCC-LOT-FAIRGROUND (handoff 2026-12-05T02:00Z). The
// primary (Municipal Gym) and Fallback #1 (Legacy Trail SR 159) are updates to
// existing URLs, not new articles.
//
// FACT DISCIPLINE (all read 2026-12-05):
// - PRIMARY: Legistar Web API, Clark County Zoning Commission event 3042
//   (Dec. 2, 2026), item 26, UC-26-0556: action "Approved" ("It was moved that
//   the recommendation be Approved"); roll call 7 ayes (Naft, McCurdy, Becker,
//   Gibson, Jones, Kirkpatrick, Segerblom). Minutes status: Draft, not posted.
// - PRIMARY: Dec. 2 BCC agenda sheet / staff report (Legistar attachment
//   9fd8778c…): site addresses 2955 Las Vegas Blvd S & 150 Convention Center
//   Dr; 9.96 acres; CR zone; two parcels; north parcel = fairground /
//   recreational facility (1.25-acre center area + 17,424 sq ft NE corner,
//   temporary parking between); south parcel stays parking (477 spaces) + 200
//   temporary on north = 677, 72 required; no permanent structures; existing
//   6-ft wrought-iron fence and gate on LVB; no landscaping existing or
//   proposed; applicant justification (food trucks, convention-related
//   exhibitions, entertainment events with food and alcohol; several days to
//   several months; tents); El Morocco and La Concha motels history; 2010 and
//   2012 approvals expired; no adjacent residential; staff recommended
//   approving use permits + waivers 3-6 and DENYING waivers 1-2 (street and
//   parking-lot landscaping) and the design review (heat sink, pedestrians);
//   conditions: vehicle sales only with a temporary event, no long-term
//   vehicle storage, LVB gates open during operating hours, special event
//   permit for events affecting the right-of-way / needing Metro, tents max
//   180 days in 12 months, 2-year commencement; Winchester TAB approval;
//   5 approvals / 5 protests; held Nov. 4 and Nov. 18 per Segerblom;
//   applicant Siegel Design & Development.
// - SUPPORTING (attributed): KSNV/News 3, Nov. 13, 2026 (Siegel Group).
// OMITTED ON PURPOSE (unresolved): whether the Commission adopted staff's
//   landscaping denials or approved those waivers (minutes not posted; the
//   article says so); event names, dates, operator, ticketing; any business
//   detail on the Siegel Group not in a source read.
// IMAGERY: no first-party photo of this lot exists in the image library or
//   repo. Card uses a generated editorial cover; the hero is photoless. No
//   image-library usage records apply.
//   node scripts/generate-guide-cover.mjs --slug las-vegas-convention-center-lot-outdoor-events-siegel \
//     --category "Local Feature" --subject "Convention Center Lot" \
//     --out lvcc-lot-outdoor-events-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/las-vegas-convention-center-lot-outdoor-events-siegel";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const TITLE =
  "The Big Empty Lot Between the Strip and the Convention Center Is Approved for Outdoor Events";

const meta: StoryMeta = {
  title: "Strip Lot by the Convention Center Approved for Outdoor Events | LVINIT",
  headline: TITLE,
  description:
    "Clark County approved a Siegel-owned, nearly 10-acre paved lot at Las Vegas Blvd and Convention Center Dr for live entertainment, food-truck events, pop-ups and parking. What was approved, what staff pushed back on, and what's still unknown.",
  path: PATH,
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Convention Center Lot Outdoor Events", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function ConventionCenterLotOutdoorEventsPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The fenced, paved lot at Las Vegas Boulevard and Convention Center Drive, part of which once held the El Morocco and La Concha motels, can now host live entertainment, food-truck events, pop-up tents and convention parking. No permanent buildings. No event dates yet.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's being approved and built around the valley.",
        stories: [
          {
            name: "Hylo Park in North Las Vegas",
            href: "/guides/hylo-park-north-las-vegas-sports-entertainment-district",
            category: "Local Feature",
            dek: "A 73-acre youth sports and entertainment district off the Strip, on the old Fiesta Rancho site.",
          },
          {
            name: "A Robotaxi Charging Yard Is Coming to Main Street",
            href: "/guides/arts-district-robotaxi-charging-yard-main-street-las-vegas",
            category: "Local Feature",
            dek: "Another empty lot, another approval the same week, in the Arts District.",
          },
          {
            name: "Holiday Lights in Las Vegas, 2026",
            href: "/guides/holiday-lights-las-vegas-2026",
            category: "Local Feature",
            dek: "Where to actually go for lights this season.",
          },
        ],
      }}
      ctas={{
        heading: "Trying to figure out Las Vegas?",
        body:
          "If you're new here or thinking about moving, ask me what's actually changing around town and what it means day to day. I'll give you the honest version.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you've driven the north end of the Strip, you know the lot: a big, flat, fenced stretch of pavement on Las Vegas Boulevard next to the west side of the Las Vegas Convention Center, across from Resorts World. On Dec. 2, Clark County commissioners voted 7-0 to approve a request from a Siegel company to use it for outdoor events with live entertainment, food-truck gatherings, pop-up tents, convention parking and event-tied vehicle sales. Here's what that actually means, and what hasn't been decided yet."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> county use
            permits for a recreational facility (the county&rsquo;s term; the
            staff report calls it a fairground), live entertainment, a parking
            lot, and vehicle sales and rentals.
          </li>
          <li>
            <span className="text-lvinit-black">Where:</span> 9.96 acres east
            of Las Vegas Boulevard South and north of Convention Center Drive,
            listed at 2955 Las Vegas Blvd. S. and 150 Convention Center Dr., in
            unincorporated Winchester.
          </li>
          <li>
            <span className="text-lvinit-black">Who applied:</span> Siegel LV
            North Strip, LLC, with Siegel Design &amp; Development as the
            applicant contact. News 3 identified the applicant as the Siegel
            Group.
          </li>
          <li>
            <span className="text-lvinit-black">The vote:</span> approved 7-0
            at the County Commission&rsquo;s Dec. 2, 2026 zoning meeting, after
            being held twice, on Nov. 4 and Nov. 18.
          </li>
          <li>
            <span className="text-lvinit-black">When:</span> no events or
            dates have been announced.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What's planned for the lot">
        <p className="text-body-lg text-lvinit-warmgray">
          The site is two parcels, and the plan treats them differently. From
          the county staff report:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The north parcel becomes the
            event ground.</span> Two event areas, a 1.25-acre space in the
            middle and a 17,424-square-foot space in the northeast corner,
            with temporary parking in between.
          </li>
          <li>
            <span className="text-lvinit-black">The south parcel stays a
            parking lot.</span> It has 477 spaces now. Add 200 temporary
            spaces on the north side and the site has 677. The county requires
            72.
          </li>
          <li>
            <span className="text-lvinit-black">No permanent buildings.</span>{" "}
            Anything that goes up is temporary: pop-up tents, exhibition and
            entertainment tents, and portable structures tied to a specific
            event.
          </li>
          <li>
            <span className="text-lvinit-black">The kinds of events.</span>{" "}
            The applicant&rsquo;s letter lists food-truck exhibitions,
            exhibitions of goods and services tied to the convention center,
            entertainment events, and events with food and alcohol. It says a
            single use could run anywhere from several days to several months,
            sometimes with more than one going at once, like convention
            parking alongside an unrelated show.
          </li>
          <li>
            <span className="text-lvinit-black">Access stays the
            same.</span> There&rsquo;s an existing driveway on Convention
            Center Drive and a gated driveway on Las Vegas Boulevard, behind
            the six-foot wrought-iron fence that&rsquo;s already there.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The applicant says similar events have already been held on the
          property, usually around big convention center shows, without
          problems. County staff said the same: several temporary events, no
          reported complaints.
        </p>
      </StorySection>

      <StorySection heading="Why the lot has been empty for so long">
        <p className="text-body-lg text-lvinit-warmgray">
          Part of this site was the El Morocco and La Concha motels, and
          it&rsquo;s been used as parking since at least the 1970s, according
          to the staff report. The motels are long gone. The county approved
          bigger plans here before, a recreational facility with retail,
          restaurants and an arcade in 2010, then office and retail space in
          temporary structures in 2012. Both approvals expired without being
          built.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          This approval is more modest. It doesn&rsquo;t build anything. It
          lets the owner put the pavement to work with temporary events, and
          the applicant&rsquo;s own letter frames the landscaping waivers as
          things that &ldquo;could be corrected upon permanent development of
          the property.&rdquo; So read it as an interim use, not the lot&rsquo;s
          final form.
        </p>
      </StorySection>

      <StorySection muted heading="The part county staff didn't like">
        <p className="text-body-lg text-lvinit-warmgray">
          Staff backed the event, entertainment and parking uses. They pointed
          to similar approvals next door at Resorts World and to the north at
          the Las Vegas Fairground, and to the fact that no homes sit next to
          the site.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Where staff drew the line was shade. The owner asked to skip the
          required landscaping along Las Vegas Boulevard and Convention Center
          Drive and inside the parking lot. Staff recommended denying that, and
          the overall design review, because both streets carry heavy foot
          traffic, there&rsquo;s almost no street landscaping on that block,
          and the bare lot &ldquo;currently acts as a large heat sink.&rdquo;
          Anyone who&rsquo;s walked from the Strip to the convention center in
          July knows the feeling.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The Commission&rsquo;s recorded action reads &ldquo;moved that the
          recommendation be Approved.&rdquo; The official minutes, which would
          show exactly which waivers and conditions were adopted, are still in
          draft. Until they&rsquo;re posted, I can&rsquo;t tell you whether the
          landscaping requirement survived.
        </p>
      </StorySection>

      <StorySection heading="The conditions staff attached">
        <p className="text-body-lg text-lvinit-warmgray">
          The staff report lists these conditions if approved. I&rsquo;ll
          update this if the final minutes change them.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">No car lot.</span> Vehicle
            sales and rentals only alongside a temporary event on site, and no
            long-term vehicle storage between events.
          </li>
          <li>
            <span className="text-lvinit-black">Gates open.</span> The
            Las Vegas Boulevard gates have to stay open during operating hours
            so cars don&rsquo;t back up onto the Strip.
          </li>
          <li>
            <span className="text-lvinit-black">Tents have a clock.</span>{" "}
            Per the Fire Prevention Bureau, temporary tents can stay up no more
            than 180 days in any 12-month period.
          </li>
          <li>
            <span className="text-lvinit-black">Event permits still
            apply.</span> Events that affect the public right-of-way or need
            Metro on site need a special event permit from Clark County Public
            Works.
          </li>
          <li>
            <span className="text-lvinit-black">Use it or lose it.</span> The
            approval expires if the use doesn&rsquo;t start within two years.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What this means if you live here">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Mostly a convention-week
            space.</span> The application is built around the convention
            center next door: overflow parking, exhibitions, and events timed
            to big shows. If you avoid the Strip during CES, expect this lot to
            be part of that scene.
          </li>
          <li>
            <span className="text-lvinit-black">Maybe something for
            locals.</span> Food-truck events and outdoor concerts are on the
            list, and those could be worth a trip. Whether events will be
            public, ticketed or trade-only hasn&rsquo;t been announced.
          </li>
          <li>
            <span className="text-lvinit-black">Traffic on that
            corner.</span> Las Vegas Boulevard at Convention Center Drive is
            already busy. Big events here will add to it, which is why the
            gate and special-event permit conditions matter.
          </li>
          <li>
            <span className="text-lvinit-black">Not the next resort.</span>{" "}
            No building, tower or permanent venue is approved here. If that
            ever comes, it&rsquo;ll be a separate application.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s the same pattern I keep seeing around town this month:
          empty lots getting put to work before anyone builds on them. The{" "}
          <Link
            href="/guides/arts-district-robotaxi-charging-yard-main-street-las-vegas"
            className={linkCls}
          >
            robotaxi charging yard approved on Main Street
          </Link>{" "}
          the same day is another one. For a very different kind of entertainment
          district, a youth sports and entertainment project off the Strip,
          compare{" "}
          <Link
            href="/guides/hylo-park-north-las-vegas-sports-entertainment-district"
            className={linkCls}
          >
            Hylo Park in North Las Vegas
          </Link>
          . And if you&rsquo;re new here and still sorting out which parts of
          the valley are for visitors and which are for daily life, start with{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            moving to Las Vegas
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The landscaping
            outcome.</span> Staff recommended denying the landscaping waivers
            and the design review. Final minutes aren&rsquo;t posted yet.
          </li>
          <li>
            <span className="text-lvinit-black">Events, dates and
            tickets.</span> No first event, operator lineup or public access
            details have been announced.
          </li>
          <li>
            <span className="text-lvinit-black">Photos.</span> I haven&rsquo;t
            shot this lot for LVINIT yet, so there&rsquo;s no photo here
            instead of a stand-in.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County</span>, Zoning
            Commission meeting, Dec. 2, 2026, item 26 (UC-26-0556): action and
            roll-call vote.{" "}
            <a
              href="https://clark.legistar.com/View.ashx?M=A&ID=1461746&GUID=9DAFE3CF-DD93-4996-98F2-9EE8ABD86C3A"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              clark.legistar.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, Dec. 2,
            2026 agenda sheet and staff report, UC-26-0556 (Siegel LV North
            Strip, LLC).{" "}
            <a
              href="https://clark.legistar1.com/clark/attachments/9fd8778c-6748-4071-b3d0-e85eb5818764.pdf"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              clark.legistar1.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 (KSNV)</span>,
            &ldquo;Siegel Group proposes live music, special events for lot
            near convention center,&rdquo; Nov. 13, 2026.{" "}
            <a
              href="https://news3lv.com/news/local/siegel-group-live-music-special-events-parking-lot-las-vegas-convention-center-strip-entertainment-development-clark-county"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              news3lv.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
