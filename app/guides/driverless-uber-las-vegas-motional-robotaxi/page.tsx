import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// LIVING IN LAS VEGAS / TRANSPORTATION — Motional's Hyundai IONIQ 5 robotaxis
// now run fully driverless on the Uber network in Las Vegas (announced
// Dec. 2, 2026).
// Built by the LVINIT Daily Publisher (2026-12-03) from Local Radar primary
// assignment LR-MOTIONAL-UBER-FULLY-DRIVERLESS-LV (handoff 2026-12-03T02:00Z).
//
// FACT DISCIPLINE (all read 2026-12-03):
// - PRIMARY: Motional, "Motional Robotaxis Now Fully Driverless on Uber in
//   Las Vegas," Dec. 2, 2026: fully driverless commercial service on Uber;
//   all-electric IONIQ 5; UberX / Uber Electric / Uber Comfort / Uber Comfort
//   Electric requests in active service areas may be matched at no
//   additional cost; notification each time, accept or switch to a non-AV
//   ride; opt in via "Ride Preferences" to increase matching odds; coverage
//   described as Strip casino pickup zones, Downtown entertainment and dining
//   venues, shopping and community districts; touchscreen climate controls;
//   English/Spanish/French/Korean; route + detection visualization;
//   iHeartRadio stations; 1M+ autonomous miles in LV and 250+ local team
//   members (Motional's figures); TÜV SÜD safety case assessment; Uber
//   safety guidelines alignment.
// - PRIMARY: Motional / Uber, "Uber and Motional Launch Robotaxi Service in
//   Las Vegas," Mar. 13, 2026: vehicle operator initially behind the wheel;
//   launch pickup areas: Las Vegas Blvd rideshare zones incl. Resorts World
//   and Encore, Westgate, curbside Downtown, Town Square; driverless expected
//   by end of 2026.
// OMITTED ON PURPOSE (unresolved): a current service-area map, airport or
//   suburban (Summerlin/Henderson) coverage, fleet size, hours, Nevada
//   approval details, Zoox details (not primary-verified), any price claim
//   beyond "no additional cost," any safety statistic.
// IMAGERY: LVINIT still of I-15 and the south Strip from a high-rise window
//   (from Mikey's own video). It is CONTEXT ONLY: no robotaxi is identified
//   in it, and the caption/alt say so. No Motional/Uber press imagery used.
// FIRST-HAND: LVINIT has NOT ridden one yet; the article says so.
// ---------------------------------------------------------------------------

const PATH = "/guides/driverless-uber-las-vegas-motional-robotaxi";
const HERO_IMG = "/images/editorial/las-vegas-strip-i15-high-rise-window-view.jpg";
const HERO_ALT =
  "High-rise window view of I-15 traffic beside Las Vegas Strip resorts including New York-New York and the Luxor pyramid.";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const TITLE =
  "Driverless Ubers Are Now Live in Las Vegas: How It Works, How to Opt In (or Say No), and What We Still Don't Know";

const meta: StoryMeta = {
  title: "Driverless Uber in Las Vegas: How Motional Robotaxis Work | LVINIT",
  headline: TITLE,
  description:
    "Motional's IONIQ 5 robotaxis now run on Uber in Las Vegas with nobody in the driver's seat. Which Uber rides can match you with one, how to opt in or switch to a regular car, what it costs, and what hasn't been published.",
  path: PATH,
  image: HERO_IMG,
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Driverless Uber in Las Vegas", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function DriverlessUberLasVegasPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Living in Las Vegas",
        headline: TITLE,
        subheadline:
          "As of Dec. 2, some UberX and Uber Comfort requests in Las Vegas can be matched with a Motional robotaxi that has no human driver. You get a heads-up every time, and you can say no.",
        image: HERO_IMG,
        imageAlt: HERO_ALT,
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on getting around the valley.",
        stories: [
          {
            name: "The Maryland Parkway RED LINE",
            href: "/guides/maryland-parkway-red-line-rtc-las-vegas",
            category: "Local Feature",
            dek: "RTC's faster bus line on Maryland Parkway: what's running and what's still torn up.",
          },
          {
            name: "The Downtown Arts District",
            href: "/neighborhoods/downtown-arts-district",
            category: "Neighborhoods",
            dek: "A local's guide to one of the areas Motional says it serves.",
          },
          {
            name: "Moving to Las Vegas: Where to Start",
            href: "/guides/moving-to-las-vegas",
            category: "Moving Here",
            dek: "The basics of choosing an area before you choose a house.",
          },
        ],
      }}
      ctas={{
        heading: "New to Las Vegas?",
        body:
          "Ask me how people actually get around the part of the valley you're looking at, car, rideshare, bus or bike, and I'll give you a straight answer.",
      }}
    >
      <StoryLede
        kicker="Living in Las Vegas"
        lead="Order an Uber in Las Vegas now and the car that shows up might have nobody behind the wheel. On Dec. 2, Motional announced that its Hyundai IONIQ 5 robotaxis run as a fully driverless commercial service on the Uber network here. Since March, those same cars carried a human operator in the driver's seat. That person is gone now. Here's how it works, how to get one (or avoid one), and what still hasn't been published."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What changed:</span> Motional
            robotaxis on Uber in Las Vegas no longer have a vehicle operator.
            Motional calls it a fully driverless commercial service, announced
            Dec. 2, 2026.
          </li>
          <li>
            <span className="text-lvinit-black">The car:</span> an all-electric
            Hyundai IONIQ 5 with Motional&rsquo;s sensors on it.
          </li>
          <li>
            <span className="text-lvinit-black">Which rides:</span> requests
            for UberX, Uber Electric, Uber Comfort or Uber Comfort Electric in
            an active service area can be matched with one.
          </li>
          <li>
            <span className="text-lvinit-black">Cost:</span> Motional says a
            robotaxi match comes at no additional cost. You pay the fare of
            the ride you requested.
          </li>
          <li>
            <span className="text-lvinit-black">Your choice:</span> you get a
            notification each time you&rsquo;re matched, and you can accept it
            or switch to a regular car.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="How you actually get matched">
        <p className="text-body-lg text-lvinit-warmgray">
          You can&rsquo;t pick &ldquo;robotaxi&rdquo; as its own ride type.
          It works the other way around: you request one of the four eligible
          Uber options, and if you&rsquo;re in an area Motional serves and a
          robotaxi is the right match, Uber offers it to you.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Want one?</span> Motional says
            you can improve your odds by opting in under{" "}
            <span className="text-lvinit-black">Ride Preferences</span> in the
            Uber app. Opting in raises your chances; it doesn&rsquo;t
            guarantee a match.
          </li>
          <li>
            <span className="text-lvinit-black">Don&rsquo;t want one?</span>{" "}
            You&rsquo;re notified every time you&rsquo;re matched with an
            autonomous vehicle, and you can switch to a non-autonomous ride
            from there.
          </li>
          <li>
            <span className="text-lvinit-black">Riding with someone else&rsquo;s
            account?</span> The notification goes to whoever booked, so if
            you&rsquo;re putting a parent or a visiting friend in an Uber, it
            helps to tell them this is possible before the car arrives.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Where it runs (as far as anyone has published)">
        <p className="text-body-lg text-lvinit-warmgray">
          Motional hasn&rsquo;t published a service-area map. Its Dec. 2
          announcement describes coverage in broad terms:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>casino pickup zones on the Strip;</li>
          <li>
            Downtown entertainment and dining venues (if you spend time in the{" "}
            <Link href="/neighborhoods/downtown-arts-district" className={linkCls}>
              Downtown and Arts District
            </Link>{" "}
            area, this is you);
          </li>
          <li>shopping and community districts.</li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          For a more specific sense of the footprint, the March 2026 launch,
          when cars still had an operator, named rideshare zones along Las
          Vegas Boulevard including Resorts World and Encore, Westgate,
          curbside pickups in Downtown Las Vegas, and the Town Square shopping
          district. That was the supervised launch list, though. Motional
          hasn&rsquo;t said whether the driverless area matches it exactly.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          What that means if you live in Summerlin, Henderson, the northwest
          or the southwest: nothing in the announcement says the service
          reaches your neighborhood, and I&rsquo;m not going to guess. If you
          opt in and never get matched from home, that&rsquo;s probably why.
        </p>
      </StorySection>

      <StorySection muted heading="What the ride is like, per Motional">
        <p className="text-body-lg text-lvinit-warmgray">
          I haven&rsquo;t taken one yet, so this part is Motional&rsquo;s
          description, not mine:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            Audio cues greet you and walk you through buckling up and starting
            the ride, which you can do from the Uber app or the in-car
            touchscreens.
          </li>
          <li>
            The touchscreens let you set the cabin temperature and fan speed.
          </li>
          <li>
            Screen and voice prompts are available in English, Spanish, French
            or Korean.
          </li>
          <li>
            During the trip, the screen shows your route and what the car is
            detecting around it: traffic signals, other vehicles, pedestrians
            and cyclists.
          </li>
          <li>
            There&rsquo;s a Motional Robotaxi Radio station and other
            commercial-free stations through iHeartRadio.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Why this is happening here first">
        <p className="text-body-lg text-lvinit-warmgray">
          Las Vegas has been Motional&rsquo;s home testing ground for years.
          The company says it has driven more than 1 million autonomous miles
          in the city and has more than 250 team members here. Motional and
          Uber first ran a supervised pilot in Las Vegas in 2022, relaunched
          robotaxi rides on Uber on March 13, 2026, with a vehicle operator
          behind the wheel, and said at the time it expected to go fully
          driverless by the end of 2026. The Dec. 2 announcement is that
          promise landing.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          On safety, here&rsquo;s exactly what Motional claims, attributed to
          Motional: an independent assessor, T&Uuml;V S&Uuml;D, reviewed its
          safety case program and found it conforms to an industry best
          practice for safety-case assessment; it also worked with Uber to
          confirm alignment with Uber&rsquo;s safety guidelines for autonomous
          providers. The base vehicle, the IONIQ 5, carries an IIHS Top Safety
          Pick+ rating and a 5-star NHTSA crash rating. Those are ratings for
          the car, not for the self-driving system. Motional hasn&rsquo;t
          published crash or incident statistics for the driverless service,
          and I&rsquo;m not adding any.
        </p>
      </StorySection>

      <StorySection muted heading="What this means if you live here">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">You&rsquo;re going to see
            them.</span> An IONIQ 5 with a sensor array and an empty driver&rsquo;s
            seat, around the Strip and Downtown. That&rsquo;s this.
          </li>
          <li>
            <span className="text-lvinit-black">Hosting visitors?</span> If
            you send guests to the Strip by Uber, they may get matched with a
            robotaxi. Tell them they can accept it or switch.
          </li>
          <li>
            <span className="text-lvinit-black">Don&rsquo;t count on it
            yet.</span> Matching is opportunistic, and fleet size and hours
            haven&rsquo;t been published. If you need a ride at a specific
            time, plan on a regular Uber and treat a robotaxi as a maybe.
          </li>
          <li>
            <span className="text-lvinit-black">It&rsquo;s one more option,
            not a transit system.</span> For daily commuting without a car,
            look at RTC routes like the{" "}
            <Link href="/guides/maryland-parkway-red-line-rtc-las-vegas" className={linkCls}>
              Maryland Parkway RED LINE
            </Link>
            . If you&rsquo;re{" "}
            <Link href="/guides/moving-to-las-vegas" className={linkCls}>
              moving to Las Vegas
            </Link>
            , most of the valley is still built around owning a car.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">A service-area map.</span> Not
            published. Whether driverless rides reach the airport, Summerlin,
            Henderson or other residential areas isn&rsquo;t stated.
          </li>
          <li>
            <span className="text-lvinit-black">Fleet size and hours.</span>{" "}
            Not published.
          </li>
          <li>
            <span className="text-lvinit-black">State approvals.</span> The
            announcement doesn&rsquo;t describe them, so I&rsquo;m not either.
          </li>
          <li>
            <span className="text-lvinit-black">A first-hand ride.</span> I
            haven&rsquo;t ridden one for LVINIT yet. The photo at the top is my
            own shot of I-15 and the south Strip, used for context. It
            doesn&rsquo;t show a robotaxi.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Motional</span>, &ldquo;Motional
            Robotaxis Now Fully Driverless on Uber in Las Vegas,&rdquo; Dec. 2,
            2026.{" "}
            <a
              href="https://motional.com/news/motional-robotaxis-now-fully-driverless-uber-las-vegas"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              motional.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Motional</span>, &ldquo;Uber and
            Motional Launch Robotaxi Service in Las Vegas,&rdquo; March 13,
            2026.{" "}
            <a
              href="https://motional.com/news/uber-and-motional-launch-robotaxi-service-las-vegas"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              motional.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
