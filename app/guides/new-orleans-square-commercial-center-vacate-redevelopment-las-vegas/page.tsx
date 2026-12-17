import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT: the Clark County Redevelopment Agency's Dec 16, 2026
// decision to vacate and hold New Orleans Square (900 Liberace Ave) inside the
// Historic Commercial Center, and adopt a tenant relocation-assistance policy.
// Built by the LVINIT Daily Publisher (2026-12-17) from Local Radar primary
// assignment LR-CC-RDA-NEW-ORLEANS-SQUARE-900-LIBERACE.
//
// FACT DISCIPLINE (verified this run, 2026-12-17):
// - RDA agenda, Dec 16, 2026 (PRIMARY, clarkcountynv.gov PDF, read): item 4
//   New Orleans Square Relocation Assistance Policy and Procedures; item 5
//   rehabilitation, demolition or vacating of 900 Liberace Ave, APN
//   162-10-510-029, +/- 1.14 acres, four two-story retail/office buildings,
//   72,500 gross sq ft.
// - KTNV, Dec 16 (read): RDA voted against county-led redevelopment; board up
//   and hold for possible private investment; $6.5M purchase in 2024; quotes
//   from Chairman Michael Naft, Commissioner Justin Jones, Monica Gresser.
// - Fox5, Dec 16 (read): ten remaining tenants must leave; rehab "upwards of
//   $25 million"; overarching relocation policy approved, specific package
//   still being developed; Segerblom: move out "in the next several months";
//   commissioners want input from development experts.
// - KTNV, Oct 2026 (read): four buildings; demolition about $3.8M; up to
//   about $25.3M to make leasable; Oct 21 meeting deferred decision.
// - Local Radar read the Legistar action summary and staff reports (scenario 5
//   "vacate and hold"; consultant for a "more comprehensive global approach";
//   90-day written notice). Legistar was not reachable from this run; those
//   points are used only where news coverage corroborates them.
// OMITTED: vote count, occupancy %, rent figures, specific relocation dollar
//   caps (Fox5 says the property-specific package is still being developed),
//   notice dates, consultant name, tenant list beyond the named tenant quoted
//   on the record, relocation duration.
// MUST NOT CLAIM: demolition, notices already sent, evictions, a developer or
//   future use, or that the rest of Commercial Center is affected.
// IMAGERY: no Commercial Center photography in the image library (54 images
//   searched) and no morning media added. Photoless hero; card uses a
//   generated editorial cover. No image-library usage applies.
//   node scripts/generate-guide-cover.mjs --slug new-orleans-square-commercial-center-vacate-redevelopment-las-vegas \
//     --category "Local Feature" --subject "New Orleans Square" \
//     --out new-orleans-square-commercial-center-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/new-orleans-square-commercial-center-vacate-redevelopment-las-vegas";
const TITLE =
  "Clark County Will Empty New Orleans Square at Commercial Center and Hold It. Here’s What That Means";
const AGENDA_URL =
  "https://www.clarkcountynv.gov/adobe/assets/urn:aaid:aem:b2631cde-e550-4325-a3f8-705e8c2e8bbb/original/as/RDA-Agenda-12.16.2026.pdf";
const MEETING_URL =
  "https://clark.legistar.com/MeetingDetail.aspx?ID=1460416&GUID=DF858FE8-E7C2-4A2E-94A6-D53D8D537CEF";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const meta: StoryMeta = {
  title: "New Orleans Square Will Be Vacated: What's Next | LVINIT",
  headline: TITLE,
  description:
    "On Dec. 16 Clark County's Redevelopment Agency chose to vacate New Orleans Square at 900 Liberace Ave in the Commercial Center and hold it rather than rehab or demolish it. Why, what it means for the 10 remaining tenants, and what happens next.",
  path: PATH,
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "New Orleans Square", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function NewOrleansSquarePage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The county isn't tearing it down and isn't fixing it up. It's emptying the building, securing it, and looking for a bigger redevelopment play.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on how older parts of Las Vegas are being reworked.",
        stories: [
          {
            name: "The Neon Museum is moving next to Fremont",
            href: "/guides/neon-museum-moving-main-street-stewart-downtown-las-vegas",
            category: "Local Feature",
            dek: "Where the museum is going, why, and what still needs council approval.",
          },
          {
            name: "Desert Pines redevelopment",
            href: "/guides/desert-pines-golf-course-redevelopment-east-las-vegas",
            category: "Local Feature",
            dek: "What's planned for the former golf course site in east Las Vegas.",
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
        heading: "Trying to make sense of a changing part of town?",
        body:
          "Older corridors near the Strip are where a lot of the valley's next chapter gets decided. If you want a local read on an area, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Clark County is going to empty New Orleans Square, the aging two-story office and retail complex at 900 Liberace Ave inside the Historic Commercial Center, just east of the Strip off East Sahara Avenue. On Wednesday, Dec. 16, 2026, the Clark County Redevelopment Agency (the County Commission sitting as the agency's board) chose to move the remaining tenants out and hold the property instead of spending tens of millions to rehab it or paying to knock it down. The building stays standing, at least for now."
      />

      <StorySection heading="What the county actually decided">
        <p className="text-body-lg text-lvinit-warmgray">
          The agenda item put three paths on the table for the property:
          rehabilitation, demolition, or vacating the tenants. Commissioners
          picked the third. According to KTNV, the board voted against a
          county-led redevelopment and will board up the complex and hold it
          for possible future private investment. Fox5 reported that
          commissioners want input from development experts before deciding
          the building&rsquo;s long-term fate.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          At the same meeting, the agency adopted a New Orleans Square
          relocation assistance policy for the businesses that have to leave.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Commission Chairman Michael Naft summed up the thinking to KTNV:
          &ldquo;I don&rsquo;t think the county is well suited or the
          redevelopment agency to be flippers.&rdquo;
        </p>
      </StorySection>

      <StorySection muted heading="The property, by the numbers">
        <p className="text-body-lg text-lvinit-warmgray">
          Per the county&rsquo;s agenda, the parcel is about 1.14 acres with
          four two-story retail and office buildings totaling 72,500 gross
          square feet. The Redevelopment Agency bought it in 2024 for $6.5
          million.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The problem is what it would cost to make the buildings usable.
          KTNV reported this fall that county estimates had climbed to about
          $3.8 million to demolish, and up to about $25.3 million to bring
          the buildings up to code and make them leasable, including things
          like storefront glass and HVAC. That rehab figure is on top of what
          the county already paid.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Commissioner Justin Jones put it bluntly at Wednesday&rsquo;s
          meeting: &ldquo;the county paying $25 million for a building that
          doesn&rsquo;t justify it, I think that would be a crazy use of
          taxpayer funds.&rdquo;
        </p>
      </StorySection>

      <StorySection heading="What it means for the businesses inside">
        <p className="text-body-lg text-lvinit-warmgray">
          Fox5 reported that ten tenants remain and will have to leave.
          Commissioner Tick Segerblom said they should expect to move out
          &ldquo;in the next several months&rdquo; and that he plans to advise
          them to prepare for a move that could be permanent.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          That&rsquo;s a shift. Back in the fall, when rehab was still on the
          table, some tenants expected a temporary move while the buildings
          were fixed. &ldquo;We always were going to have to move, but we
          thought it initially was going to be a temporary move for
          us,&rdquo; Monica Gresser of Brazen Architecture, which has been in
          the complex since 2021, told Fox5. &ldquo;Now it sounds like it
          really is a permanent move.&rdquo;
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The relocation policy the agency adopted calls for written notice
          before anyone has to move (reported as at least 90 days) and help
          with moving and re-establishment costs. Fox5 reported that the
          specific package for New Orleans Square tenants is still being
          worked out, so I&rsquo;m not quoting dollar amounts here. No notices
          had been reported as sent as of Dec. 17.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you&rsquo;re a customer of a business in the complex, they&rsquo;re
          still open for now. It&rsquo;s worth asking them where
          they&rsquo;re headed.
        </p>
      </StorySection>

      <StorySection muted heading="What it does not mean">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">It&rsquo;s not being
            demolished.</span> Demolition was one of the options and the board
            didn&rsquo;t choose it. Gresser told KTNV, &ldquo;They&rsquo;re
            not going to demolish it right now, it sounds like, but they are
            going to board it up.&rdquo;
          </li>
          <li>
            <span className="text-lvinit-black">It&rsquo;s not the whole
            Commercial Center.</span> The vote covers the one county-owned
            parcel at 900 Liberace Ave. The rest of the Commercial Center has
            other owners, and its restaurants and shops aren&rsquo;t part of
            this decision.
          </li>
          <li>
            <span className="text-lvinit-black">There&rsquo;s no developer or
            new use yet.</span> Nobody has been named, and nothing has been
            proposed for the site.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Why this matters beyond one building">
        <p className="text-body-lg text-lvinit-warmgray">
          The Commercial Center is an older, independent-business district
          sitting between the Strip and the neighborhoods east of it, the
          kind of place locals know and visitors mostly drive past. The county
          stepped in as a property owner here, and tenants like Gresser argued
          this fall that fixing New Orleans Square up could be the catalyst
          for the rest of the center.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Wednesday&rsquo;s vote changes the bet. Rather than restore one
          complex building by building, the county is betting a bigger
          private or public-private project can do more. The tradeoff is
          that a boarded-up building sitting empty isn&rsquo;t great for the
          neighbors either. How long it sits is the question to watch.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s part of a pattern of older parts of Las Vegas getting a
          second look, from the{" "}
          <Link
            href="/guides/neon-museum-moving-main-street-stewart-downtown-las-vegas"
            className={linkCls}
          >
            Neon Museum&rsquo;s planned move next to Fremont
          </Link>{" "}
          to the{" "}
          <Link
            href="/guides/desert-pines-golf-course-redevelopment-east-las-vegas"
            className={linkCls}
          >
            Desert Pines redevelopment in east Las Vegas
          </Link>
          . If you&rsquo;re new here, our{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          is a good starting point for how the valley fits together.
        </p>
      </StorySection>

      <StorySection muted heading="What we don't know yet">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">When tenants get notice and
            the move-out date.</span> Not announced.
          </li>
          <li>
            <span className="text-lvinit-black">Who the county brings in for
            development advice</span>, and when it looks for a developer. Not
            announced.
          </li>
          <li>
            <span className="text-lvinit-black">What eventually goes
            there.</span> Undetermined, including whether the buildings are
            ever restored.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          LVINIT hasn&rsquo;t photographed New Orleans Square for this story,
          so there are no photos here rather than borrowed ones. We&rsquo;ll
          update this page when notices go out or the county names its next
          step.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County Redevelopment
            Agency</span>, meeting agenda, Dec. 16, 2026, items 4 and 5.{" "}
            <a href={AGENDA_URL} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>{" "}
            ·{" "}
            <a href={MEETING_URL} className={extCls} target="_blank" rel="noopener noreferrer">
              meeting details on clark.legistar.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">KTNV</span>, &ldquo;Clark County
            votes to board up New Orleans Square, leaving East Las Vegas
            businesses facing relocation,&rdquo; Dec. 16, 2026.{" "}
            <a
              href="https://www.ktnv.com/neighborhoods/east-las-vegas/clark-county-votes-to-board-up-new-orleans-square-leaving-east-las-vegas-businesses-facing-relocation"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              ktnv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;10
            businesses must leave Orleans Square as county weighs
            building&rsquo;s future,&rdquo; Dec. 16, 2026.{" "}
            <a
              href="https://www.fox5vegas.com/2026/12/16/future-orleans-square-uncertain-tenants-face-relocation/"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              fox5vegas.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">KTNV</span>, &ldquo;New Orleans
            Square tenants still waiting for answers on redevelopment,
            relocation,&rdquo; October 2026.{" "}
            <a
              href="https://ktnv.com/news/new-orleans-square-tenants-still-waiting-for-answers-on-redevelopment-relocation"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              ktnv.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
