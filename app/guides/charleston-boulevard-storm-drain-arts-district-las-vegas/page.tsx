import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / DOWNTOWN ARTS DISTRICT: the City of Las Vegas
// Charleston Storm Drain project (Charleston Blvd, Commerce St to Maryland
// Pkwy, plus Maryland Pkwy, Franklin Ave to Charleston). Built by the LVINIT
// Daily Publisher (2026-12-10) from the Local Radar primary assignment
// LR-CHARLESTON-STORM-DRAIN-COMMERCE-MARYLAND (handoff 2026-12-10T02:30Z,
// i.e. Wed Dec 9 ~6:30 p.m. PT).
//
// FACT DISCIPLINE (all re-read 2026-12-10):
// - PRIMARY: City of Las Vegas Public Works "Ongoing Projects" page,
//   "Charleston Storm Drain - Commerce To Maryland": next phase of the
//   Flamingo Road/Boulder Highway North Charleston Boulevard - Commerce St to
//   Maryland Pkwy flood control project; one mile of storm drain to reduce
//   flooding; new sewer and water infrastructure, traffic signal
//   modifications, median construction, new pavement; 24-hour lane
//   restrictions; business and pedestrian access maintained; $49 million;
//   funding CCRFCD, RTC, city; contractor Harber Company Inc.; start
//   Aug. 11, 2025; expected completion Fall 2027; Mon-Fri 7 a.m.-6 p.m. with
//   occasional nights/weekends; info line 702.938.5413; emergency
//   702.539.3540; general questions 702.229.6276.
// - PRIMARY: City fact sheet, June 2025 (PDF, read): Charleston from Commerce
//   to Maryland and Maryland from Franklin to Charleston; ties into the
//   city's previous storm drain project; ~two years; also pavement and
//   pedestrian updates; schedule 2025 Q3 Maryland (south of Charleston) and
//   Charleston sewer relocation; 2026 dewatering, Charleston storm drain west
//   of Maryland, laterals at 8th, 4th and 3rd; 2027 complete Charleston,
//   laterals at Casino Center, Main and Commerce, signal and roadway
//   restoration, end Q3 2027; info@charlestonstormdrain.com "Subscribe";
//   Hablamos Espanol.
// - PRIMARY: City bulletin (govdelivery, Aug. 2025): estimate $47.6M; work
//   starts on Maryland south of Charleston; large concrete box storm drains;
//   suggested alternates Sahara Ave (east-west) and Eastern Ave (north-south);
//   construction into Q3 2027.
// - SUPPORTING (attributed; Dec. 8 Cone Zone URL 404'd today, not cited):
//   Fox5 Nov. 6, 2026 headline: business owners say construction is cutting
//   into sales (attributed only). Fox5, Dec. 7, 2026: halfway through a two-year
//   timeline; city expects completion by December 2027; Arts District flooded
//   late Oct. and early Dec. 2026; Commerce St near Charleston closed and
//   staying closed a while; occasional single-lane restrictions about another
//   year; Nicole Melton (city engineering programming manager) quotes on
//   schedule, rain stopping work (deep trenches), "very, very close" to the
//   storm drain infrastructure; "putting everything back in kind"; palms near
//   4th St being replaced; drain connects to system east to Fremont, down
//   Boulder Hwy to the Flamingo Wash south of Sahara.
// OMITTED ON PURPOSE (unresolved / mustNotClaim): an exact finish date;
//   "halfway" as a city fact; current closures beyond Commerce near
//   Charleston; business sales figures; any claim it stops all flooding;
//   which section the "very close" quote covers beyond what Fox5 says.
// IMAGERY: no first-party photo of Charleston Blvd or the work zone exists
//   in the image library or repo, and no morning media was added. Card uses
//   a generated editorial cover; hero is photoless. City fact-sheet map is
//   NOT used as LVINIT imagery. No image-library usage records apply.
//   node scripts/generate-guide-cover.mjs --slug charleston-boulevard-storm-drain-arts-district-las-vegas \
//     --category "Local Feature" --subject "Charleston Storm Drain" \
//     --out charleston-storm-drain-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/charleston-boulevard-storm-drain-arts-district-las-vegas";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SRC = {
  city: "https://www.lasvegasnevada.gov/Government/Departments/Public-Works/Ongoing-Projects",
  factSheet:
    "https://files.lasvegasnevada.gov/public-works/Charleston_Blvd_Projects/Charleston_StormDrain_Factsheet_June%202025.pdf",
  bulletin: "https://content.govdelivery.com/accounts/NVLASVEGAS/bulletins/3ece7a6",
  fox5Halfway: "https://www.fox5vegas.com/2026/12/07/las-vegas-flood-control-project-reaches-halfway-point/",
  fox5Business:
    "https://fox5vegas.com/2026/11/06/las-vegas-arts-district-business-owners-say-storm-drain-construction-is-cutting-into-sales/",
};

const TITLE =
  "Why Charleston Boulevard Through the Arts District Is Torn Up, and When It Ends";

const meta: StoryMeta = {
  title: "Charleston Blvd Storm Drain Construction in the Arts District: What & How Long | LVINIT",
  headline: TITLE,
  description:
    "The lane closures on Charleston between Commerce Street and Maryland Parkway are a $49 million City of Las Vegas storm drain project meant to cut downtown flooding. What's being built, where, how long the city expects it to last, and how to get updates.",
  path: PATH,
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Charleston Blvd Storm Drain", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function CharlestonStormDrainPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "If you've driven Charleston between Commerce Street and Maryland Parkway lately, you've been in the middle of a $49 million flood-control project. The city is putting about a mile of storm drain under the road, and it expects the work to wrap up in fall 2027.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's changing downtown.",
        stories: [
          {
            name: "Downtown Arts District",
            href: "/neighborhoods/downtown-arts-district",
            category: "Neighborhood",
            dek: "What the district is actually like to live in, visit and walk.",
          },
          {
            name: "Vegas Loop Downtown Expansion",
            href: "/guides/vegas-loop-downtown-las-vegas-tunnel-expansion",
            category: "Local Feature",
            dek: "Where the Loop got approval to tunnel under more of downtown.",
          },
          {
            name: "Maryland Parkway Red Line",
            href: "/guides/maryland-parkway-red-line-rtc-las-vegas",
            category: "Local Feature",
            dek: "The RTC's rapid bus line on the other end of this project.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about living downtown?",
        body:
          "The Arts District and the older neighborhoods around it are changing fast, construction and all. If you want the honest version of what it's like to live here day to day, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If Charleston Boulevard through the Arts District has felt like one long cone zone for over a year, that's because it is. The City of Las Vegas is building about a mile of storm drain under Charleston from Commerce Street to Maryland Parkway, plus a stretch under Maryland Parkway, to move floodwater out of downtown. Work started in August 2025, and the city expects it to finish in fall 2027. Here's what's going in, why, and how to live with it in the meantime."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> about one mile of
            new storm drain, plus new sewer and water lines, traffic signal
            changes, rebuilt medians and new pavement.
          </li>
          <li>
            <span className="text-lvinit-black">Where:</span> Charleston
            Boulevard from Commerce Street to Maryland Parkway, and Maryland
            Parkway from Franklin Avenue up to Charleston.
          </li>
          <li>
            <span className="text-lvinit-black">Cost:</span> $49 million,
            paid for by the Clark County Regional Flood Control District, the
            RTC and the city.
          </li>
          <li>
            <span className="text-lvinit-black">Timeline:</span> started
            Aug. 11, 2025. The city&rsquo;s project page says fall 2027 for
            completion.
          </li>
          <li>
            <span className="text-lvinit-black">Day to day:</span> 24-hour
            lane restrictions, with business and pedestrian access kept open.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Why downtown needs it">
        <p className="text-body-lg text-lvinit-warmgray">
          Downtown and the Arts District sit low, and when a real storm hits,
          the water has to go somewhere. Too often it&rsquo;s been the
          street. Fox5 reported that the Arts District flooded again during
          heavy rain in late October and early December this year, while
          this project was still under construction.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The idea is to catch that water and carry it underground. According
          to the city&rsquo;s{" "}
          <a href={SRC.factSheet} className={extCls} target="_blank" rel="noopener noreferrer">
            project fact sheet
          </a>
          , this line ties into the city&rsquo;s earlier storm drain work in
          the area. The city calls it the next phase of its Flamingo
          Road/Boulder Highway North flood control system, and per{" "}
          <a href={SRC.fox5Halfway} className={extCls} target="_blank" rel="noopener noreferrer">
            Fox5
          </a>
          , that system runs east toward Fremont Street and down Boulder
          Highway to the Flamingo Wash south of Sahara.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          A new storm drain should make a real difference, but no drain makes
          a neighborhood flood-proof. Big desert storms can still overwhelm
          streets, so I&rsquo;d read this as &ldquo;less flooding&rdquo;, not
          &ldquo;no flooding.&rdquo;
        </p>
      </StorySection>

      <StorySection heading="Exactly where the work is">
        <p className="text-body-lg text-lvinit-warmgray">
          The main line runs under Charleston from Commerce Street on the west
          end, through the Arts District and past Las Vegas Boulevard, out to
          Maryland Parkway. A second leg runs under Maryland Parkway from
          Franklin Avenue north to Charleston.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Smaller lines called laterals branch off the main drain up the side
          streets. The city&rsquo;s schedule lists laterals at 8th, 4th and
          3rd streets, and later at Casino Center Boulevard, Main Street and
          Commerce Street. That&rsquo;s why you&rsquo;ve seen work spill a
          little way up those cross streets, not just on Charleston itself.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Beyond the storm drain, there&rsquo;s more going on: the city is also
          replacing sewer and water lines, changing traffic signals, rebuilding
          medians and repaving. Per Fox5, the city plans to put back the
          medians and trees it removed, including palms along Charleston near
          4th Street.
        </p>
      </StorySection>

      <StorySection muted heading="How long it'll last">
        <p className="text-body-lg text-lvinit-warmgray">
          The official answer from the{" "}
          <a href={SRC.city} className={extCls} target="_blank" rel="noopener noreferrer">
            city&rsquo;s project page
          </a>{" "}
          is fall 2027. The original fact sheet put the end in the third
          quarter of 2027, with the last pieces being the laterals at Casino
          Center, Main and Commerce and then signal and road restoration.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          On Dec. 7, Fox5 reported the project is about halfway through its
          two-year run, with completion expected by December 2027. Nicole
          Melton, the city&rsquo;s engineering programming manager, told{" "}
          Fox5 she expects the work to stay on schedule. The catch is weather: crews
          can&rsquo;t keep deep trenches open in the rain, so storms stop work
          while they last. A wet winter could push things back.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          My read: plan on Charleston being a construction zone through most
          of 2027 and treat fall 2027 as the target, not a promise.
        </p>
      </StorySection>

      <StorySection heading="Getting around it">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Expect lane
            restrictions around the clock.</span> The city says they&rsquo;re
            in place 24 hours a day, and Fox5 reports occasional single-lane
            restrictions will continue for about another year.
          </li>
          <li>
            <span className="text-lvinit-black">Commerce Street near
            Charleston is closed</span> and, per Fox5, will stay that way for a
            while. Closures shift as the work moves, so check before you go.
          </li>
          <li>
            <span className="text-lvinit-black">Work hours:</span> Monday
            through Friday, 7 a.m. to 6 p.m., with occasional nights and
            weekends.
          </li>
          <li>
            <span className="text-lvinit-black">Alternate routes:</span> when
            the project started, the{" "}
            <a href={SRC.bulletin} className={extCls} target="_blank" rel="noopener noreferrer">
              city suggested
            </a>{" "}
            Sahara Avenue for east-west trips and Eastern Avenue for
            north-south.
          </li>
          <li>
            <span className="text-lvinit-black">Businesses are open.</span>{" "}
            The city says business and pedestrian access is maintained the
            whole time.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What it means for the Arts District">
        <p className="text-body-lg text-lvinit-warmgray">
          This is the southern edge of the{" "}
          <Link href="/neighborhoods/downtown-arts-district" className={linkCls}>
            Arts District
          </Link>
          , where Main Street, Casino Center and the 18b blocks meet
          Charleston. Construction this long is hard on small, independent
          businesses that depend on people stopping in, and{" "}
          <a href={SRC.fox5Business} className={extCls} target="_blank" rel="noopener noreferrer">
            Fox5 has reported
          </a>{" "}
          Arts District owners saying the work is cutting into sales.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you like the district, the easiest thing you can do is keep
          going. Park a block or two off Charleston and walk in. Most of the
          neighborhood is still very walkable once you&rsquo;re off the main
          road.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Longer term, this is the unglamorous part of downtown&rsquo;s
          growth. New apartments, the{" "}
          <Link href="/guides/third-street-arts-campus-downtown-las-vegas" className={linkCls}>
            Third Street arts campus
          </Link>{" "}
          and plans like the{" "}
          <Link href="/guides/vegas-loop-downtown-las-vegas-tunnel-expansion" className={linkCls}>
            Vegas Loop expansion
          </Link>{" "}
          get the headlines. But a neighborhood that floods every time it
          storms has a hard time growing, and this is the infrastructure
          that&rsquo;s supposed to fix that. If you&rsquo;re new to the valley,
          our{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          covers more of what to expect from desert weather and the city.
        </p>
      </StorySection>

      <StorySection heading="How to get updates">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Email updates:</span> send the
            word &ldquo;Subscribe&rdquo; to{" "}
            <a href="mailto:info@charlestonstormdrain.com" className={extCls}>
              info@charlestonstormdrain.com
            </a>{" "}
            for traffic control notices.
          </li>
          <li>
            <span className="text-lvinit-black">Project info line:</span>{" "}
            702-938-5413 (Spanish spoken).
          </li>
          <li>
            <span className="text-lvinit-black">General questions:</span>{" "}
            702-229-6276.
          </li>
          <li>
            <span className="text-lvinit-black">Emergencies in the work
            zone:</span> 702-539-3540.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">An exact finish date.</span>{" "}
            The city says fall 2027; Fox5 reported December 2027. Weather
            could move it.
          </li>
          <li>
            <span className="text-lvinit-black">The halfway mark.</span>{" "}
            That&rsquo;s from Fox5&rsquo;s reporting, not a city progress
            report.
          </li>
          <li>
            <span className="text-lvinit-black">Today&rsquo;s closures.</span>{" "}
            They change as crews move. Subscribe to the city&rsquo;s updates
            for the current picture.
          </li>
          <li>
            <span className="text-lvinit-black">The final price.</span> The
            city&rsquo;s August 2025 announcement estimated $47.6 million; its
            project page now lists $49 million.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas Public
            Works</span>, Ongoing Projects: Charleston Storm Drain, Commerce
            to Maryland.{" "}
            <a href={SRC.city} className={extCls} target="_blank" rel="noopener noreferrer">
              lasvegasnevada.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Charleston Storm Drain Construction Project fact sheet, June 2025.{" "}
            <a href={SRC.factSheet} className={extCls} target="_blank" rel="noopener noreferrer">
              lasvegasnevada.gov (PDF)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            &ldquo;New Flood Control Project Begins Aug. 11&rdquo;, August
            2025.{" "}
            <a href={SRC.bulletin} className={extCls} target="_blank" rel="noopener noreferrer">
              govdelivery.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;Las Vegas
            flood control project reaches halfway point&rdquo;, Dec. 7, 2026.{" "}
            <a href={SRC.fox5Halfway} className={extCls} target="_blank" rel="noopener noreferrer">
              fox5vegas.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, &ldquo;Las Vegas
            Arts District business owners say storm drain construction is
            cutting into sales&rdquo;, Nov. 6, 2026.{" "}
            <a href={SRC.fox5Business} className={extCls} target="_blank" rel="noopener noreferrer">
              fox5vegas.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
