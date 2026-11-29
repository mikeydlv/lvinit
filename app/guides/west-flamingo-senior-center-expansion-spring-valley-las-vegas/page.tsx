import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEIGHBORHOODS & LIVING / COMMUNITY — West Flamingo Senior Center expansion,
// Spring Valley. Built by the LVINIT Daily Publisher (2026-11-29) from Local
// Radar assignment LR-WEST-FLAMINGO-SENIOR-CENTER-EXPANSION (run 37, READY -
// FIRST-PARTY MEDIA RECOMMENDED).
//
// FACT DISCIPLINE (sources read 2026-11-29):
// - PRIMARY: Clark County release 111926 ("Giving Thanks"): Commissioner
//   Michael Naft led the ribbon cutting for the expanded center at 6255 W.
//   Flamingo Rd during the annual Giving Thanks celebration (luncheon in the
//   new space; seniors shopped at no cost for Thanksgiving-meal groceries).
//   2,399 sq ft added, incl. 1,983 sq ft of new multipurpose programming
//   space; interior renovations for accessibility and circulation. Amenities:
//   multipurpose room, dance studio, game, card and craft rooms, outdoor
//   horseshoe pits. Programs for adults 50+: fitness and dance, pickleball and
//   chair volleyball, creative arts, educational seminars, field trips. The
//   release text prints no date.
// - PRIMARY: Clark County release 080626: groundbreaking Tue Aug 11 (2026),
//   8 a.m.; 2,399 sq ft addition incl. 1,983 sq ft multipurpose space;
//   reconfiguration of the existing interior. No cost given.
// - PRIMARY: County facility page: 6255 W. Flamingo, 89103 (W. Flamingo &
//   Jones); (702) 455-7742; Mon-Fri 8 a.m.-5 p.m.; closed Sat-Sun; serves
//   ages 50+. Not yet updated for the expansion.
// - Fox5 (Nov 19, 2026): ribbon cutting Thursday (Nov 19); original building
//   opened 1998; Naft "elbow to elbow" and waiting-list quotes; new space can
//   accommodate pickleball and bowling.
// OMITTED ON PURPOSE: cost (no source read gives one), contractor, fees and
//   membership rules, court/lane counts, any 2024-plan outdoor upgrades, the
//   facility page's surrounding-park amenity list (park name not verified).
//   No first-person visit claim.
// IMAGERY: no first-party photo of the center exists and no Media Image
//   Library asset shows it, so the page runs photoless and the card uses its
//   designed fallback. No image-library usage records change.
// ---------------------------------------------------------------------------

const PATH = "/guides/west-flamingo-senior-center-expansion-spring-valley-las-vegas";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const RELEASE_RIBBON = "https://www.clarkcountynv.gov/news/111926-giving-thanks";
const RELEASE_GROUNDBREAKING =
  "https://www.clarkcountynv.gov/news/080626-west-flamingo-senior-center-expansion";
const FACILITY_PAGE =
  "https://www.clarkcountynv.gov/government/departments/parks___recreation/seniors_centers/west_flamingo_senior_center/index.php";
const FOX5 =
  "https://www.fox5vegas.com/2026/11/20/clark-county-opens-expanded-west-flamingo-senior-center/";

const TITLE =
  "West Flamingo Senior Center Just Got Bigger: What Changed for 50+ Residents in Spring Valley";

const meta: StoryMeta = {
  title: "West Flamingo Senior Center Expansion: What's New in Spring Valley | LVINIT",
  headline: TITLE,
  description:
    "Clark County added about 2,400 square feet to the West Flamingo Senior Center at Flamingo and Jones, including a new multipurpose room. What was built, what the center offers adults 50 and older, and how to reach it.",
  path: PATH,
  datePublished: "2026-11-29",
  dateModified: "2026-11-29",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "West Flamingo Senior Center expansion", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function WestFlamingoSeniorCenterPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Neighborhoods & Living",
        headline: TITLE,
        subheadline:
          "Clark County finished a 2,399-square-foot addition and an interior remodel at the center on W. Flamingo Road. The ribbon cutting was Nov. 19.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More public places opening and growing around the valley.",
        stories: [
          {
            name: "Southwest Las Vegas Neighborhood Guide",
            href: "/neighborhoods/southwest-las-vegas",
            category: "Neighborhoods",
            dek: "How Spring Valley, Enterprise and the rest of the southwest fit together.",
          },
          {
            name: "Echo Trail Park Community Center",
            href: "/guides/echo-trail-park-community-center-southwest-las-vegas",
            category: "Local Feature",
            dek: "The 58,000 sq ft community center the county approved for Buffalo Dr.",
          },
          {
            name: "Mountain's Edge Recreation Center and Regional Park",
            href: "/guides/mountains-edge-recreation-center-regional-park-phase-ii-southwest-las-vegas",
            category: "Local Feature",
            dek: "Another county recreation project in the southwest valley.",
          },
        ],
      }}
      ctas={{
        heading: "Helping a parent move to Las Vegas?",
        body:
          "Tell me what a normal week looks like for them and I'll give you an honest read on which parts of the valley fit.",
      }}
    >
      <StoryLede
        kicker="Neighborhoods & Living"
        lead="The West Flamingo Senior Center, at Flamingo Road and Jones Boulevard in Spring Valley, has more room. Clark County finished a 2,399-square-foot addition and remodeled the inside of the building, and Commissioner Michael Naft cut the ribbon on Thursday, Nov. 19. Here's what was built, what the center offers, and what I couldn't confirm."
      />

      <StorySection heading="What was built">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The addition:</span> 2,399
            square feet, per Clark County. Of that, 1,983 square feet is new
            multipurpose programming space.
          </li>
          <li>
            <span className="text-lvinit-black">The remodel:</span> the county
            reconfigured the existing interior to improve accessibility,
            circulation and how the building works day to day.
          </li>
          <li>
            <span className="text-lvinit-black">What the new room can
            host:</span> Fox5 reported the new space can accommodate
            activities like pickleball and bowling. The county hasn&rsquo;t
            published court counts or equipment details.
          </li>
          <li>
            <span className="text-lvinit-black">Timeline:</span> the county
            broke ground on Tuesday, Aug. 11, 2026, and held the ribbon cutting
            on Nov. 19, about three months later.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Why the county expanded it">
        <p className="text-body-lg text-lvinit-warmgray">
          The original building opened in 1998, Fox5 reported, and the
          county says the expansion is meant to serve a growing community of
          active older adults. &ldquo;Our dance room has been elbow to
          elbow,&rdquo; Naft told Fox5. He said the waiting lists are always
          overfilled and that the new space will let the center serve more
          people in Spring Valley.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The ribbon cutting doubled as the center&rsquo;s annual Giving Thanks
          celebration. Seniors had a community luncheon in the new room and
          could shop, at no cost, for groceries to make a Thanksgiving meal at
          home, according to the county.
        </p>
      </StorySection>

      <StorySection heading="What the center offers">
        <p className="text-body-lg text-lvinit-warmgray">
          West Flamingo is a Clark County Parks and Recreation senior center
          with programming for adults 50 and older. The county lists a
          multipurpose room, a dance studio, game, card and craft rooms, and
          outdoor horseshoe pits. Programs include fitness and dance classes,
          pickleball and chair volleyball, creative arts workshops, educational
          seminars and community field trips.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The practical details, from the county&rsquo;s facility page:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Address:</span> 6255 W.
            Flamingo Rd., Las Vegas, NV 89103, at W. Flamingo and Jones.
          </li>
          <li>
            <span className="text-lvinit-black">Hours:</span> Monday through
            Friday, 8 a.m. to 5 p.m. Closed Saturday and Sunday.
          </li>
          <li>
            <span className="text-lvinit-black">Phone:</span> (702) 455-7742.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The facility page hadn&rsquo;t been updated for the expansion when I
          checked it, so call the center before you go for the current class
          schedule.
        </p>
      </StorySection>

      <StorySection muted heading="What it means if you live in Spring Valley">
        <p className="text-body-lg text-lvinit-warmgray">
          This is a small project next to the big ones going up around the
          southwest. But for a lot of people it matters more day to day. If
          you&rsquo;re 50 or older and live in central Spring Valley, or
          you&rsquo;re helping a parent who just moved here, this is a county
          center built around classes and company, not just a room to sit in.
          More room should
          mean more class times and shorter waits, though the county
          hasn&rsquo;t published a new schedule yet.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Spring Valley doesn&rsquo;t have its own LVINIT neighborhood page
          yet. My{" "}
          <Link href="/neighborhoods/southwest-las-vegas" className={linkCls}>
            Southwest Las Vegas guide
          </Link>{" "}
          explains where Spring Valley ends and Enterprise begins. For the
          county&rsquo;s much bigger recreation project in the southwest, see{" "}
          <Link
            href="/guides/echo-trail-park-community-center-southwest-las-vegas"
            className={linkCls}
          >
            the Echo Trail Park community center
          </Link>
          , and for one that&rsquo;s further along, the{" "}
          <Link
            href="/guides/mountains-edge-recreation-center-regional-park-phase-ii-southwest-las-vegas"
            className={linkCls}
          >
            Mountain&rsquo;s Edge recreation center and regional park
          </Link>
          . If you&rsquo;re planning a move for yourself or family, start with{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Cost.</span> Neither county
            release gives a final project cost, so I&rsquo;m not printing one.
          </li>
          <li>
            <span className="text-lvinit-black">Membership and fees.</span>{" "}
            The county says the center serves adults 50 and older. I
            didn&rsquo;t find fees or sign-up rules, so ask the center.
          </li>
          <li>
            <span className="text-lvinit-black">Pickleball and bowling
            setup.</span> The new room can host them, per Fox5. How many courts
            or lanes, and when they&rsquo;re scheduled, hasn&rsquo;t been
            published.
          </li>
          <li>
            <span className="text-lvinit-black">Outdoor changes.</span> Earlier
            planning coverage mentioned outdoor improvements. The county&rsquo;s
            completion release describes the addition and the interior work
            only, so I&rsquo;m not claiming anything outside changed.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Clark County</span>, release on
            the ribbon cutting and Giving Thanks celebration.{" "}
            <a href={RELEASE_RIBBON} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County</span>, release on
            the Aug. 11 groundbreaking.{" "}
            <a
              href={RELEASE_GROUNDBREAKING}
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Clark County Parks and
            Recreation</span>, West Flamingo Senior Center facility page.{" "}
            <a href={FACILITY_PAGE} className={extCls} target="_blank" rel="noopener noreferrer">
              clarkcountynv.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 Las Vegas</span>, Nov. 19,
            2026.{" "}
            <a href={FOX5} className={extCls} target="_blank" rel="noopener noreferrer">
              fox5vegas.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
