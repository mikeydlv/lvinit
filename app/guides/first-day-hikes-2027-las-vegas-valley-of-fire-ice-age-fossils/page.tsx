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
  "First Day Hikes Near Las Vegas: New Year's Eve and Jan. 1 Walks at Valley of Fire, Ice Age Fossils, the Old Fort and Spring Mountain Ranch";

const meta: StoryMeta = {
  title: "First Day Hikes 2027 Near Las Vegas: Times, Fees, Sign-Up | LVINIT",
  headline: TITLE,
  description:
    "Nevada State Parks' First Day Hikes near Las Vegas: a midnight hike at Ice Age Fossils, Valley of Fire's guided Jan. 1 hikes, a Lake Harriet loop at Spring Mountain Ranch and two Old Fort programs. Times, fees and which ones need registration.",
  path: PATH,
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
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
          "Nevada State Parks posted its New Year's lineup. Near Las Vegas, that means a midnight countdown on a fossil trail, guided hikes all morning at Valley of Fire, a short loop at Spring Mountain Ranch and two easy programs at the Old Fort downtown. Two of them need you to sign up first.",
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
        lead="If your idea of New Year's in Las Vegas doesn't involve the Strip, Nevada State Parks has a better plan. Every year the state runs First Day Hikes, guided walks meant to get people outside to start the year, and the 2027 lineup is posted. Four state parks near Las Vegas are taking part, with programs on New Year's Eve and New Year's Day. Some are easy and free with park admission, a couple are real hikes, and two need you to register ahead of time. Here's the whole local list, with times and fees, straight from the state's event pages."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Most unusual:</span> the Ice
            Age Fossils midnight hike in North Las Vegas on New Year&rsquo;s
            Eve. It&rsquo;s capped at 30 people and you must register.
          </li>
          <li>
            <span className="text-lvinit-black">Most choice:</span> Valley of
            Fire on Jan. 1, with six volunteer-led hikes through the day (no
            sign-up) plus one advanced off-trail hike (sign-up required).
          </li>
          <li>
            <span className="text-lvinit-black">Easiest with kids:</span> the
            Ice Age Fossils afternoon walk on Jan. 1, or the Fallout scavenger
            hunt at the Old Fort downtown on Dec. 31.
          </li>
          <li>
            <span className="text-lvinit-black">Closest to Red Rock:</span> a
            1-mile loop around Lake Harriet at Spring Mountain Ranch on Jan.
            1. Registration required.
          </li>
          <li>
            <span className="text-lvinit-black">Cost:</span> the programs are
            free. You pay normal park admission, which runs from $3 a person
            to $10 a car ($15 for non-Nevada plates).
          </li>
          <li>
            <span className="text-lvinit-black">Dogs:</span> no pets at Ice
            Age Fossils, the Old Fort, Spring Mountain Ranch or the advanced
            Valley of Fire hike. The Valley of Fire volunteer hikes allow
            them, per the state&rsquo;s listing.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="New Year's Eve, Thursday, Dec. 31">
        <h3 className="font-display text-subhead font-bold text-lvinit-black">
          Ice Age Fossils State Park: Midnight Hike
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          This is the one I&rsquo;d jump on first. You walk the Big Dig Trail
          at night and count down to midnight at the Camp Site shade structure
          along the trail. The park is at 8660 N. Decatur Blvd. in North Las
          Vegas, where you can walk through trenches dug by earlier fossil
          expeditions.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>10:30 p.m. to 12:30 a.m., meeting at the visitor center.</li>
          <li>
            You have to arrive between 10:15 and 10:45 p.m. The park says the
            gates close outside that window.
          </li>
          <li>
            Registration is required and capped at the first 30 people.
            It closes when it fills or at noon Dec. 31, whichever comes
            first. Unregistered walk-ups get turned away.{" "}
            <Ext href={SRC.iafMidnight}>Event page and sign-up form</Ext>.
          </li>
          <li>
            About 2 miles on uneven, gravelly ground with some steps and
            steep slopes.
          </li>
          <li>
            Bring flashlights, at least one for every two people. The park
            prefers red lights because they&rsquo;re easier on wildlife, and
            says UV lights are welcome. Bring warm layers and a blanket, too.
          </li>
          <li>
            $3 a person, kids 12 and under free. The museum is closed for
            this one, but the gift shop and restrooms are open at check-in.
          </li>
        </ul>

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
          Valley of Fire State Park: Advanced Off-Trail Hike
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          A separate hike led by park staff to features most visitors never
          see. This is the hard one.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>9 a.m. The meeting spot goes only to registered hikers.</li>
          <li>
            About 3.5 miles on sandy, rocky terrain with a lot of elevation
            gain. The park is clear that you need to know your own limits.
          </li>
          <li>
            Registration is required by email to the park interpreter. The
            address is on the <Ext href={SRC.vofAdvanced}>event page</Ext>,
            and the park says it will update the page when the hike fills.
          </li>
          <li>Park entry is $10 a vehicle, or $15 for non-Nevada plates.</li>
        </ul>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Spring Mountain Ranch State Park: Lake Harriet Loop
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          Spring Mountain Ranch sits off State Route 159 (6375 Hwy. 159) on
          the Red Rock side of the valley. Park staff will lead a 1-mile loop
          around Lake Harriet and talk about the ranch&rsquo;s history.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>9 a.m. The meeting spot goes to registered hikers.</li>
          <li>Moderate, with a little elevation gain and small obstacles.</li>
          <li>
            Registration is required through the form on the{" "}
            <Ext href={SRC.smr}>event page</Ext>.
          </li>
          <li>Park entry is $10 a vehicle, or $15 for non-Nevada plates.</li>
        </ul>

        <h3 className="mt-10 font-display text-subhead font-bold text-lvinit-black">
          Ice Age Fossils State Park: Afternoon Hike
        </h3>
        <p className="mt-4 text-body-lg text-lvinit-warmgray">
          If midnight is too late, this is the daytime version. A guided walk
          along the Las Vegas Wash Trail, with staff explaining what lived
          here during the Ice Age.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>11:45 a.m., meeting at the visitor center.</li>
          <li>
            About 1.5 miles on uneven, gravelly ground with some steps and
            steep slopes.
          </li>
          <li>
            No registration. $3 a person, kids 12 and under free.{" "}
            <Ext href={SRC.iafAfternoon}>Event page</Ext>.
          </li>
        </ul>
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
