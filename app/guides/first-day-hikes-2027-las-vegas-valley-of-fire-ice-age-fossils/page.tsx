import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEW & NOTEWORTHY / OUTDOORS: Nevada State Parks First Day Hikes 2027 (and
// the New Year's Eve programs) at the Southern Nevada state parks closest to
// Las Vegas. Built by the LVINIT Daily Publisher (2026-12-14) from Local Radar
// item LR-NV-STATE-PARKS-FIRST-DAY-HIKES-2027 (CONDITIONAL in the handoff
// generated 2026-12-14T02:40Z, i.e. Sun Dec 13 ~6:40 p.m. PT). The condition
// (no Valley of Fire Jan. 1 listing on parks.nv.gov) was resolved today: the
// paginated official listing (parks.nv.gov/events?category=167, pages P0-P20)
// now carries both Valley of Fire Jan. 1 events and a Spring Mountain Ranch
// hike. The handoff's primary and both fallbacks were UPDATES to existing
// pages, so this was the strongest new-URL candidate.
//
// FACT DISCIPLINE (every event page READ 2026-12-14 on parks.nv.gov):
// - Ice Age Fossils Midnight Hike: Thu Dec 31 10:30 p.m.-12:30 a.m.; meet at
//   Visitor Center; Big Dig Trail, countdown at Camp Site shade structure;
//   2 miles, uneven/gravelly, steps, steep slopes; registration REQUIRED,
//   first 30, Google Form, closes at capacity or noon 12/31; arrive
//   10:15-10:45 p.m. or gates closed; unregistered turned away; flashlights
//   required (1 per 2 people), red preferred; museum closed, gift shop and
//   restrooms open at check-in; $3/person, kids 12 and under free; no pets;
//   minors with an adult.
// - Ice Age Fossils Afternoon Hike: Fri Jan 1 11:45 a.m.; Visitor Center;
//   Las Vegas Wash Trail, 1.5 miles, uneven/gravelly, steps, steep slopes;
//   no registration; $3/person, kids 12 and under free; no pets.
// - Old Las Vegas Mormon Fort "Cool Birds and Hot Drinks": Thu Dec 31 7 a.m.;
//   light walking, birding, hot drinks, bring a mug/binoculars; no
//   registration; $3 museum admission; no pets.
// - Old Fort "Fallout Scavenger Hunt": Thu Dec 31, drop in 12-3 p.m.; prizes
//   for finishing; game knowledge not required; no registration; $3; no pets.
// - Spring Mountain Ranch: Fri Jan 1 9 a.m.; 1-mile loop around Lake Harriet,
//   moderate, slight elevation gain; registration REQUIRED (Google Form);
//   meeting spot sent to registrants; $10/vehicle ($15 non-NV); no pets.
// - Valley of Fire Advanced Off-Trail Hike: Fri Jan 1 9 a.m.; 3.5 miles,
//   sandy/rocky, large elevation gain; registration REQUIRED by emailing the
//   park interpreter; meeting spot sent to registrants; $10/$15 per vehicle;
//   no pets.
// - Valley of Fire Volunteer-Led Hikes (Vegas Hikers): Fri Jan 1; White Domes
//   Loop 8-9 a.m.; Scout's Arch 9-11:30 a.m. (3 mi off-trail, 500 ft gain,
//   light scrambling, meet P1 on Mouse's Tank Rd); Rainbow Vista 10-11 a.m.;
//   Pinnacles Loop 10 a.m.-1:30 p.m. (5 mi, meet Atlatl Rock Picnic Area);
//   Duck Rock and Petroglyphs 10:30 a.m.-1:30 p.m. (3 mi off-trail); Mouse's
//   Tank 1-2 p.m. (0.75 mi); no registration; pets allowed (per that page);
//   park fee $10/$15 per vehicle; "trails feel twice as long as listed".
// - Park pages READ 2026-12-14: Ice Age Fossils 8660 N Decatur Blvd, North
//   Las Vegas; Old Fort 500 E. Washington Ave.; Spring Mountain Ranch 6375
//   Hwy. 159, Blue Diamond; Valley of Fire 29450 Valley of Fire Rd, Overton,
//   annual maintenance closure Dec. 1-14. Old Fort: 1855, "first permanent,
//   non-native settlement in the Las Vegas Valley"; Nov 20, 2026 news notice
//   of road construction near the entrance.
// UPDATE 2026-12-31 (event pages re-read ~1:15 p.m. PT): the state canceled
//   both Ice Age Fossils hikes and Spring Mountain Ranch over the forecast. The
//   Valley of Fire advanced hike is full. Volunteer hikes and both Old Fort
//   programs still listed with no cancellation.
// OMITTED ON PURPOSE: a statewide event count (Fox5 says "more than 20"; not
// needed); drive times; any claim that Mikey attended a past First Day Hike;
// weather; Vegas Hikers details beyond what the state's page says.
// IMAGERY: no first-party photo of any of these parks exists in the image
// library (54 images searched) or the repo, and no morning media was added.
// Card uses a generated editorial cover; hero is photoless. No image-library
// usage applies.
//   node scripts/generate-guide-cover.mjs --slug first-day-hikes-2027-las-vegas-valley-of-fire-ice-age-fossils \
//     --category "Local Feature" --subject "First Day Hikes" \
//     --out first-day-hikes-2027-las-vegas-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/first-day-hikes-2027-las-vegas-valley-of-fire-ice-age-fossils";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const EV = "https://parks.nv.gov/events/first-day-hikes-2027-";
const SRC = {
  listing: "https://parks.nv.gov/firstday",
  iafMidnight: `${EV}ice-age-fossils-midnight-hike`,
  iafAfternoon: `${EV}ice-age-fossils-afternoon-hike`,
  fortBirds: `${EV}old-las-vegas-mormon-fort-cool-birds-and-hot-drinks`,
  fortFallout: `${EV}fallout-scavenger-hunt-at-the-old-fort`,
  smr: `${EV}spring-mountain-ranch`,
  vofAdvanced: `${EV}valley-of-fire-advanced-off-trail-hike`,
  vofVolunteer: `${EV}valley-of-fire-volunteer-led-hikes`,
  vofPark: "https://parks.nv.gov/parks/valley-of-fire",
  fortRoadwork: "https://parks.nv.gov/news/road-construction-at-old-las-vegas-mormon-fort",
};

const TITLE =
  "First Day Hikes Near Las Vegas: What's Canceled and What's Still On for Jan. 1";

const meta: StoryMeta = {
  title: "First Day Hikes 2027 Near Las Vegas: What's Canceled | LVINIT",
  headline: TITLE,
  description:
    "Ice Age Fossils and Spring Mountain Ranch canceled their First Day Hikes over the weather forecast. Valley of Fire's volunteer-led Jan. 1 hikes were still listed as of Dec. 31. Times and fees.",
  path: PATH,
  datePublished: "2026-12-14",
  dateModified: "2026-12-31",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "First Day Hikes 2027", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={extCls} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function FirstDayHikes2027Page() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "New & Noteworthy",
        headline: TITLE,
        subheadline:
          "Updated Dec. 31: the state canceled the hikes at Ice Age Fossils and Spring Mountain Ranch because of the weather forecast. Valley of Fire's volunteer-led hikes were still listed this afternoon.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More ways to get outside around the valley this winter.",
        stories: [
          {
            name: "Red Rock Legacy Trail",
            href: "/guides/red-rock-legacy-trail-summerlin-las-vegas",
            category: "Local Feature",
            dek: "The paved trail from Summerlin toward Red Rock Canyon.",
          },
          {
            name: "Lee Canyon this season",
            href: "/guides/lee-canyon-2026-27-season-west-bowl-las-vegas",
            category: "Local Feature",
            dek: "Skiing and snow play up on Mount Charleston.",
          },
          {
            name: "Holiday lights around Las Vegas",
            href: "/guides/holiday-lights-las-vegas-2026",
            category: "Local Feature",
            dek: "The big light displays, dates and what they cost.",
          },
        ],
      }}
      ctas={{
        heading: "New to Las Vegas, or thinking about it?",
        body:
          "Winter is when this place is at its best outside, and a lot of people don't realize how much is within an hour of their front door. If you want the honest version of what living here is like, ask me.",
      }}
    >
      <StoryLede
        kicker="New & Noteworthy"
        lead="If your idea of New Year's in Las Vegas doesn't involve the Strip, Nevada State Parks has a better plan. Every year the state runs First Day Hikes, guided walks meant to get people outside to start the year. The weather has cut this year's list down. Here's what's canceled, what was still on as of Dec. 31, and the times and fees from the state's event pages."
      />

      <StorySection muted heading="Update, Dec. 31: three hikes are canceled">
        <p className="text-body-lg text-lvinit-warmgray">
          The state canceled these because of potentially hazardous weather in
          the forecast:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <Ext href={SRC.iafMidnight}>Ice Age Fossils midnight hike</Ext>,
            Dec. 31.
          </li>
          <li>
            <Ext href={SRC.iafAfternoon}>Ice Age Fossils afternoon hike</Ext>,
            Jan. 1.
          </li>
          <li>
            <Ext href={SRC.smr}>Spring Mountain Ranch hike</Ext>, Jan. 1.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          When we checked early in the afternoon on Dec. 31, Valley of
          Fire&rsquo;s{" "}
          <Ext href={SRC.vofVolunteer}>volunteer-led hikes</Ext> were still
          listed for Jan. 1. That page says rain alone won&rsquo;t cancel them,
          but lightning, a flash flood risk or moderate to heavy downpours will.
          Check it again before you drive out. The advanced off-trail hike there
          is full.
        </p>
      </StorySection>


      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Most choice:</span> Valley of
            Fire on Jan. 1, with six volunteer-led hikes through the day (no
            sign-up). The separate advanced off-trail hike is full.
          </li>
          <li>
            <span className="text-lvinit-black">Easiest with kids:</span> the
            Fallout scavenger hunt at the Old Fort downtown, noon to 3 p.m. on
            Dec. 31.
          </li>
          <li>
            <span className="text-lvinit-black">Cost:</span> the programs are
            free. You pay normal park admission, which runs from $3 a person
            to $10 a car ($15 for non-Nevada plates).
          </li>
          <li>
            <span className="text-lvinit-black">Dogs:</span> no pets at
            the Old Fort. The Valley of Fire volunteer hikes allow
            them, per the state&rsquo;s listing.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="New Year's Eve, Thursday, Dec. 31">
        <h3 className="font-display text-subhead font-bold text-lvinit-black">
          Canceled: Ice Age Fossils State Park: Midnight Hike
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          The state called this one off because of the forecast. Don&rsquo;t head to
          the park tonight.{" "}
          <Ext href={SRC.iafMidnight}>Event page</Ext>.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Old Las Vegas Mormon Fort: Cool Birds and Hot Drinks
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          A slow morning at the Old Fort, 500 E. Washington Ave., just north
          of downtown. Park staff lead some light walking around the grounds
          to look at birds, and there are hot drinks.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>Starts at 7 a.m.</li>
          <li>
            No registration. Bring binoculars if you have them and your own
            mug. No bird knowledge needed.
          </li>
          <li>
            $3 a person museum admission.{" "}
            <Ext href={SRC.fortBirds}>Event page</Ext>.
          </li>
        </ul>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Old Las Vegas Mormon Fort: Fallout Scavenger Hunt
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          Same park, later in the day. You hunt around the fort for characters
          from the Fallout video games, and people who finish get prizes. The
          park says you don&rsquo;t need to know the games.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>Drop in any time from noon to 3 p.m.</li>
          <li>
            No registration. $3 a person museum admission.{" "}
            <Ext href={SRC.fortFallout}>Event page</Ext>.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="New Year's Day, Friday, Jan. 1">
        <h3 className="font-display text-subhead font-bold text-lvinit-black">
          Valley of Fire State Park: Volunteer-Led Hikes
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          The local hiking group Vegas Hikers is running its yearly New
          Year&rsquo;s Day hikes at Valley of Fire, northeast of the valley
          near Overton. There&rsquo;s no sign-up. You pick a hike, show up at
          the meeting spot and pay the park entry fee. Here&rsquo;s the
          schedule as the state lists it:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">White Domes Loop</span>, 8 to
            9 a.m. A 1-mile loop. Meet at the White Domes Loop trailhead.
          </li>
          <li>
            <span className="text-lvinit-black">Scout&rsquo;s Arch</span>, 9
            to 11:30 a.m. About 3 miles off-trail with roughly 500 feet of
            climbing and some light scrambling. Meet at parking lot P1 on
            Mouse&rsquo;s Tank Road (also called White Domes Road).
          </li>
          <li>
            <span className="text-lvinit-black">Rainbow Vista</span>, 10 to 11
            a.m. 1 mile out and back. Meet at the Rainbow Vista trailhead.
          </li>
          <li>
            <span className="text-lvinit-black">Pinnacles Loop</span>, 10 a.m.
            to 1:30 p.m. A 5-mile loop. Meet at the Atlatl Rock picnic area.
          </li>
          <li>
            <span className="text-lvinit-black">Duck Rock and
            Petroglyphs</span>, 10:30 a.m. to 1:30 p.m. About 3 miles
            off-trail, out and back. Meet at the pullout by the gate between
            the P3 and White Domes Loop parking lots, at the far north end of
            the road.
          </li>
          <li>
            <span className="text-lvinit-black">Mouse&rsquo;s Tank</span>, 1
            to 2 p.m. Three-quarters of a mile out and back. Meet at the
            Mouse&rsquo;s Tank trailhead.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Park entry is $10 a vehicle, or $15 for non-Nevada plates. The state
          says to look up your route to the trailhead before you go, and warns
          that trails out there &ldquo;feel twice as long as listed.&rdquo;
          Believe that one. The sand slows you down.{" "}
          <Ext href={SRC.vofVolunteer}>Event page</Ext>.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Valley of Fire State Park: Advanced Off-Trail Hike (Full)
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          All the spots on this 9 a.m. staff-led hike are taken. The park is
          pointing people to the volunteer-led hikes above instead.{" "}
          <Ext href={SRC.vofAdvanced}>Event page</Ext>.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Canceled: Spring Mountain Ranch State Park: Lake Harriet Loop
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          This 9 a.m. guided walk is off because of the forecast.{" "}
          <Ext href={SRC.smr}>Event page</Ext>.
        </p>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Canceled: Ice Age Fossils State Park: Afternoon Hike
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          The 11:45 a.m. walk is off for the same reason.{" "}
          <Ext href={SRC.iafAfternoon}>Event page</Ext>.
        </p>
      </StorySection>

      <StorySection muted heading="Before you go">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Everything can be
            canceled.</span> Every listing says the program depends on weather
            and staff. Registered hikers get a message if it&rsquo;s called
            off. For drop-in events, check the event page before you leave.
          </li>
          <li>
            <span className="text-lvinit-black">Minors need an
            adult.</span> Every event requires anyone under 18 to be with an
            adult.
          </li>
          <li>
            <span className="text-lvinit-black">Dress for winter
            desert.</span> Early mornings and late nights out here get cold,
            and the state lists water, closed-toe or hiking shoes and
            weather-appropriate layers for every hike.
          </li>
          <li>
            <span className="text-lvinit-black">Valley of Fire&rsquo;s
            maintenance closure.</span> The park closes to all visitors from
            Dec. 1 through Dec. 14 every year for maintenance, according to
            its <Ext href={SRC.vofPark}>park page</Ext>. That window ends well
            before New Year&rsquo;s.
          </li>
          <li>
            <span className="text-lvinit-black">Roadwork at the Old
            Fort.</span> The state posted a{" "}
            <Ext href={SRC.fortRoadwork}>notice on Nov. 20</Ext> that road
            construction near the park entrance may affect access. Leave a
            few extra minutes.
          </li>
          <li>
            <span className="text-lvinit-black">Need an
            accommodation?</span> The state asks you to contact the park or
            event coordinator at least 10 days ahead. Contact details are on
            each event page.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Why this is worth doing">
        <p className="text-body-lg text-lvinit-warmgray">
          People who move here tend to discover the outdoors the slow way. The
          Strip gets all the attention, and it takes a while to realize how
          much open desert, red rock and mountain is close by, or that
          December and January are the best months to be out in it. A guided
          First Day Hike is an easy way in. Somebody who knows the place
          shows you around, and it costs little more than the gate fee.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It also spreads you around the valley. The Old Fort, built in 1855,
          was the first permanent non-native settlement in the Las Vegas
          Valley, according to the state, and it&rsquo;s right downtown. Ice
          Age Fossils is on the far north edge of the valley. If you live up
          that way, the{" "}
          <Link
            href="/guides/i-215-northern-beltway-trail-north-las-vegas"
            className={linkCls}
          >
            Northern Beltway Trail project
          </Link>{" "}
          is worth knowing about too. Spring Mountain Ranch is out past Summerlin on the same road as
          the{" "}
          <Link
            href="/guides/red-rock-legacy-trail-summerlin-las-vegas"
            className={linkCls}
          >
            Red Rock Legacy Trail
          </Link>
          . If you want more trail ideas closer to home, the{" "}
          <Link
            href="/guides/blue-diamond-wash-trail-southwest-las-vegas"
            className={linkCls}
          >
            Blue Diamond Wash Trail
          </Link>{" "}
          in the southwest is another good one. And if you&rsquo;d rather
          start the year in snow,{" "}
          <Link
            href="/guides/lee-canyon-2026-27-season-west-bowl-las-vegas"
            className={linkCls}
          >
            Lee Canyon
          </Link>{" "}
          is open for the season. New to town? The{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          covers how the valley is laid out.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The state is running First Day Hikes at parks all over Nevada, from
          Lake Tahoe to Ely. The{" "}
          <Ext href={SRC.listing}>full statewide list</Ext> is on the Nevada
          State Parks site.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Nevada State Parks</span>,
            First Day Hikes 2027 event pages for Ice Age Fossils (midnight and
            afternoon hikes), Old Las Vegas Mormon Fort (Cool Birds and Hot
            Drinks; Fallout Scavenger Hunt), Spring Mountain Ranch and Valley
            of Fire (volunteer-led hikes; advanced off-trail hike), read Dec.
            14, 2026.{" "}
            <Ext href={SRC.listing}>parks.nv.gov/firstday</Ext>
          </li>
          <li>
            <span className="text-lvinit-black">Nevada State Parks</span>,
            park pages for Ice Age Fossils, Old Las Vegas Mormon Fort, Spring
            Mountain Ranch and Valley of Fire (addresses, entry fees and the
            Valley of Fire maintenance closure), read Dec. 14, 2026.{" "}
            <Ext href={SRC.vofPark}>parks.nv.gov</Ext>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
