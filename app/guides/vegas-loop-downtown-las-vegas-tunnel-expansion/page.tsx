import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / DOWNTOWN — City of Las Vegas Planning Commission
// approves a major amendment (26-0431-SUP1) expanding where The Boring
// Company's Vegas Loop tunnel use is allowed under city streets (Nov. 10, 2026).
// Built by the LVINIT Daily Publisher (2026-12-06) from Local Radar Publisher
// Fallback #2 LR-VEGAS-LOOP-DOWNTOWN-TUNNEL-EXPANSION-2026 (handoff
// 2026-12-06T02:00Z). The primary assignment (Legacy Trail SR 159
// undercrossing) is an update to an existing URL, and Fallback #1 (First
// Friday pause) is also an existing-URL update, so neither can be today's new
// article.
//
// FACT DISCIPLINE (all read 2026-12-06):
// - PRIMARY: City of Las Vegas Planning Commission Action Minutes, Nov. 10,
//   2026, item 31: 26-0431-SUP1, applicant TBC-The Boring Company, owner
//   G Capital Investment, LLC et al; major amendment to SUP 20-0204-SUP1 to
//   expand a proposed monorail (tunnel) use beneath Grand Central Pkwy
//   (Bonneville to Main), W. Carson Ave (Grand Central to Main), Bonneville
//   Ave to Martin L. King Blvd (between Charleston and Main), and Sahara Ave
//   to Rancho Dr (between Las Vegas Blvd and Desert Inn Rd). Correct ward is
//   Ward 3 (Diaz). Motion by Schlottman to approve with conditions; passed
//   6-0, 1 abstention (Rogan, due to his work as an attorney for Clark County
//   with The Boring Company and Stephanie Gronauer).
// - PRIMARY: Nov. 10 PC packet, agenda memo + conditions + staff report for
//   26-0431-SUP1 (pp. 1187-1197): "P.C.: Final Action (Unless Appealed
//   Within 10 Days)"; 11 neighborhood associations notified; 0 protests,
//   0 approvals. History: Dec. 2020 SUP for tunnel under LVB (Sahara to
//   Ogden), Ogden (LVB to Main), Main (Ogden to LVB); June 2022 Monorail
//   Agreement; Oct. 2022 admin SDR 22-0349 for a station on 8.90 acres at
//   2000 S. Las Vegas Blvd and 1850 S. Main St; Jan. 2023 extension of time;
//   July 2023 major amendment expanding the use under 4th St, Bonneville,
//   Desert Inn, Grand Central Pkwy, Main, MLK, Ogden, Paradise, Rancho, Robin
//   Leach Ln, Sahara, St. Louis, I-15 and US 95; building permit C23-00281
//   submitted Jan. 2023 for a tunnel connecting The Strat to the Plaza, "No
//   permits have been issued." Conceptual station map amended to add a
//   future station at the Allure Condominium development on Sahara; "there
//   are no development plans at this time." Station locations decided later
//   through Site Development Plan Reviews. Conditions: void in two years
//   unless exercised; conceptual TIA before a permit for a site-specific
//   station; build per the Boring Company Monorail Agreement. Staff: network
//   meant to connect downtown to the resort corridor, UNLV, Harry Reid
//   International Airport and Allegiant Stadium; fare-paying passengers in
//   autonomous electric vehicles.
// - PRIMARY: Kaempfer Crowell justification letter in the packet (July 20,
//   2026): Allure Condos, 200 W. Sahara Ave.
// - PRIMARY: City of Las Vegas news release, Jan. 28, 2026: first permit to
//   The Boring Company to begin construction of a tunnel; a direct link from
//   the LVCC campus to The Strat; first city Vegas Loop station just north of
//   The Strat; no schedule given.
// OMITTED ON PURPOSE (unresolved): whether anyone appealed (not found on the
//   city's Upcoming Agenda Items page, Dec. 6; the article says so);
//   construction progress on the LVCC-to-Strat link since January; any
//   downtown station opening; any timeline, fare or ridership; UNLV station
//   status; any claim the Allure station will be built.
// IMAGERY: no first-party photo of these streets exists in the image library
//   or repo. Card uses a generated editorial cover; hero is photoless. No
//   image-library usage records apply.
//   node scripts/generate-guide-cover.mjs --slug vegas-loop-downtown-las-vegas-tunnel-expansion \
//     --category "Local Feature" --subject "Vegas Loop Downtown" \
//     --out vegas-loop-downtown-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/vegas-loop-downtown-las-vegas-tunnel-expansion";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const PC_MINUTES = "https://lasvegas.primegov.com/Public/CompiledDocument/62417";
const PC_PACKET = "https://lasvegas.primegov.com/Public/CompiledDocument/62412";
const CITY_RELEASE = "https://content.govdelivery.com/accounts/NVLASVEGAS/bulletins/4065448";

const TITLE =
  "The Vegas Loop Just Got Approval to Tunnel Under More of Downtown Las Vegas. Here's Where";

const meta: StoryMeta = {
  title: "Vegas Loop Downtown Tunnel Expansion Approved: The Routes | LVINIT",
  headline: TITLE,
  description:
    "The Las Vegas Planning Commission approved The Boring Company's request to expand where Vegas Loop tunnels can run under city streets, including Grand Central Parkway, Carson Avenue and Sahara. What was approved, what wasn't, and where the project actually stands.",
  path: PATH,
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Vegas Loop Downtown Tunnel Expansion", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function VegasLoopDowntownTunnelExpansionPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "On Nov. 10, the city's Planning Commission voted 6-0 to add more downtown and Sahara-corridor streets to the map of where The Boring Company may run Loop tunnels. It's a permission slip for routes, not a construction schedule, and no new stations were approved.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on how people will get around, and what's changing downtown.",
        stories: [
          {
            name: "The Maryland Parkway Red Line",
            href: "/guides/maryland-parkway-red-line-rtc-las-vegas",
            category: "Local Feature",
            dek: "The RTC's big transit project for the Maryland Parkway corridor, explained.",
          },
          {
            name: "Driverless Ubers Are Now Live in Las Vegas",
            href: "/guides/driverless-uber-las-vegas-motional-robotaxi",
            category: "Local Feature",
            dek: "How robotaxi matching on Uber works, and how to opt in or say no.",
          },
          {
            name: "The Downtown Arts District",
            href: "/neighborhoods/downtown-arts-district",
            category: "Neighborhoods",
            dek: "A local's guide to what the 18b Arts District is actually like.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about living downtown?",
        body:
          "Transit plans come and go. If you're weighing downtown or the Sahara corridor as a place to live, ask me what's actually built, what's approved and what's still a map. I'll give you the honest version.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Every few months someone asks me when the Loop is coming downtown. Here's the newest official piece of that answer. On Nov. 10, 2026, the City of Las Vegas Planning Commission approved The Boring Company's request to expand where its Vegas Loop tunnels are allowed to run under city streets: more of Grand Central Parkway, West Carson Avenue, a stretch between Charleston and Main, and the Sahara corridor out toward Desert Inn. It's a real step, but it's a step on paper. Here's what the city approved, what it didn't, and where the project actually stands."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> a &ldquo;major
            amendment&rdquo; to the special use permit the city first granted
            The Boring Company in 2020 for a tunnel system it classifies as a
            monorail use. Case number 26-0431-SUP1.
          </li>
          <li>
            <span className="text-lvinit-black">The vote:</span> 6-0 at the
            Planning Commission on Nov. 10, 2026, with one commissioner
            abstaining. City staff recommended approval.
          </li>
          <li>
            <span className="text-lvinit-black">What it adds:</span> tunnel
            routes under parts of Grand Central Parkway, West Carson Avenue,
            Bonneville Avenue/Martin L. King Boulevard and Sahara
            Avenue/Rancho Drive, plus a possible future station at the Allure
            condos on Sahara on the company&rsquo;s conceptual map.
          </li>
          <li>
            <span className="text-lvinit-black">What it doesn&rsquo;t
            add:</span> any approved station, any construction date or any
            opening date.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="The streets in the new approval">
        <p className="text-body-lg text-lvinit-warmgray">
          Here&rsquo;s how the city&rsquo;s action minutes describe the added
          routes, all beneath public right-of-way:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Grand Central Parkway</span>{" "}
            between Bonneville Avenue and Main Street, the Symphony Park side
            of downtown.
          </li>
          <li>
            <span className="text-lvinit-black">West Carson Avenue</span>{" "}
            between Grand Central Parkway and Main Street.
          </li>
          <li>
            <span className="text-lvinit-black">Bonneville Avenue to Martin
            L. King Boulevard</span>, between Charleston Boulevard and Main
            Street.
          </li>
          <li>
            <span className="text-lvinit-black">Sahara Avenue to Rancho
            Drive</span>, between Las Vegas Boulevard and Desert Inn Road.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The original notice listed three wards. The minutes correct that:
          it&rsquo;s Ward 3, Councilwoman Olivia Diaz&rsquo;s ward.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If some of those street names sound familiar, it&rsquo;s because
          they are. A July 2023 amendment had already added a long list of
          city streets to the Loop permit, including Grand Central Parkway,
          Bonneville, Martin L. King, Rancho, Sahara and Desert Inn. This
          approval fills in specific stretches the company asked to add now.
          It&rsquo;s a refinement of the map, not a brand-new idea.
        </p>
      </StorySection>

      <StorySection heading="The Allure station is a dot on a map, for now">
        <p className="text-body-lg text-lvinit-warmgray">
          The headline-grabbing piece is a station. The Boring Company amended
          its conceptual station map to include a future station at the
          Allure condominiums, 200 W. Sahara Ave., per the company&rsquo;s
          justification letter.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Read the staff report closely, though. It says that per the
          submitted plans, &ldquo;there are no development plans at this
          time.&rdquo; And it&rsquo;s explicit that every station location
          will be decided later through separate Site Development Plan
          Reviews, with design review before anything gets permitted or
          built. Before the city issues a permit for any specific station,
          the company also has to submit a traffic study estimating how many
          cars it brings to surrounding streets, including park-and-ride
          users.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          So if you live at Allure, or near it, nothing has been approved to
          be built at your building. What changed is that a station there is
          now on the conceptual map the city works from.
        </p>
      </StorySection>

      <StorySection muted heading="Where the Loop actually stands in the city">
        <p className="text-body-lg text-lvinit-warmgray">
          It helps to separate approvals from construction. From the staff
          report and the city&rsquo;s own announcements:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">December 2020:</span> City
            Council approved the first tunnel permit, under Las Vegas
            Boulevard from Sahara to Ogden, Ogden to Main, and Main back to
            Las Vegas Boulevard.
          </li>
          <li>
            <span className="text-lvinit-black">June 2022:</span> the Council
            approved a Monorail Agreement giving The Boring Company the right
            to build and operate the system in the city.
          </li>
          <li>
            <span className="text-lvinit-black">October 2022:</span> city
            staff approved a site plan for a station on 8.90 acres at 2000 S.
            Las Vegas Blvd. and 1850 S. Main St., the area around The Strat.
          </li>
          <li>
            <span className="text-lvinit-black">July 2023:</span> the Council
            approved the big route expansion across more city streets.
          </li>
          <li>
            <span className="text-lvinit-black">January 2026:</span> the city
            issued The Boring Company its first permit to begin construction
            of a tunnel, a direct link from the Las Vegas Convention Center
            campus to The Strat, with the first city Loop station planned just
            north of The Strat. The city gave no schedule.
          </li>
          <li>
            <span className="text-lvinit-black">November 2026:</span>{" "}
            the amendment in this story.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          One more detail from the staff report: a building permit for a
          tunnel connecting The Strat to the Plaza downtown was submitted in
          January 2023, and as of the November report, no permits had been
          issued for it. In other words, the tunnel into the heart of
          downtown is still a plan.
        </p>
      </StorySection>

      <StorySection heading="What this means if you live or work downtown">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The city is all in on the
            concept.</span> Staff tied the approval to the Vision 2045
            Downtown Las Vegas Master Plan&rsquo;s goal of moving people more
            efficiently. The stated end goal is a network linking downtown to
            the Strip, UNLV, Harry Reid International Airport and Allegiant
            Stadium, with fare-paying riders in autonomous electric vehicles.
          </li>
          <li>
            <span className="text-lvinit-black">Don&rsquo;t plan around it
            yet.</span> No downtown station has been approved under this
            amendment and nothing here sets a date. If you&rsquo;re choosing
            where to live, rent or open a business, treat the Loop as a
            maybe-someday amenity, not a reason to pick one block over
            another.
          </li>
          <li>
            <span className="text-lvinit-black">The Sahara corridor is in
            play.</span> Sahara between Las Vegas Boulevard and Desert Inn
            sits right on the line between the city and unincorporated Clark
            County, where most of the Strip is. That&rsquo;s one of the
            obvious seams for connecting downtown to the resort corridor.
          </li>
          <li>
            <span className="text-lvinit-black">Most of it is
            underground.</span> The staff report&rsquo;s reasoning is that
            tunnels under public streets don&rsquo;t change the land use above
            them. The parts neighbors will see are stations and their
            traffic, and those each get their own review.
          </li>
          <li>
            <span className="text-lvinit-black">It fits a bigger
            pattern.</span> Between the{" "}
            <Link href="/guides/maryland-parkway-red-line-rtc-las-vegas" className={linkCls}>
              RTC&rsquo;s Red Line on Maryland Parkway
            </Link>
            ,{" "}
            <Link href="/guides/driverless-uber-las-vegas-motional-robotaxi" className={linkCls}>
              driverless Ubers
            </Link>{" "}
            and a{" "}
            <Link
              href="/guides/arts-district-robotaxi-charging-yard-main-street-las-vegas"
              className={linkCls}
            >
              robotaxi charging yard approved on Main Street
            </Link>
            , how people get around the core of the valley is changing faster
            than it has in a long time.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Whether anyone
            appealed.</span> The Planning Commission&rsquo;s decision is final
            unless appealed within 10 days. I didn&rsquo;t find it on the
            city&rsquo;s list of upcoming agenda items when I checked on Dec.
            6, but I haven&rsquo;t seen a formal record either way.
          </li>
          <li>
            <span className="text-lvinit-black">Construction
            progress.</span> I haven&rsquo;t verified how far the Convention
            Center-to-Strat tunnel has gotten since the January permit.
          </li>
          <li>
            <span className="text-lvinit-black">Any timeline, fare or
            ridership.</span> None appears in the city record, so I&rsquo;m
            not giving one.
          </li>
          <li>
            <span className="text-lvinit-black">Photos.</span> I haven&rsquo;t
            shot these streets for LVINIT yet, so this story runs without
            photography rather than with a stand-in.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission Action Minutes, Nov. 10, 2026, item 31
            (26-0431-SUP1).{" "}
            <a href={PC_MINUTES} className={extCls} target="_blank" rel="noopener noreferrer">
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission meeting packet, Nov. 10, 2026: agenda memo,
            conditions, staff report and justification letter for
            26-0431-SUP1 (large PDF).{" "}
            <a href={PC_PACKET} className={extCls} target="_blank" rel="noopener noreferrer">
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            news release on the first Boring Company tunnel permit, Jan. 28,
            2026.{" "}
            <a href={CITY_RELEASE} className={extCls} target="_blank" rel="noopener noreferrer">
              content.govdelivery.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
