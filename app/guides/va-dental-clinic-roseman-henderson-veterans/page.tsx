import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEIGHBORHOODS & LIVING / SERVICES — VA dental clinic at Roseman University's
// Henderson campus. Built by the LVINIT Daily Publisher (2026-11-30) from Local
// Radar assignment LR-ROSEMAN-VA-DENTAL-CLINIC-HENDERSON (run 38, READY -
// FIRST-PARTY MEDIA RECOMMENDED).
//
// FACT DISCIPLINE (sources read 2026-11-30):
// - PRIMARY: Roseman University release, Nov 10, 2026 (Jason Roth): ribbon
//   cutting "on the eve of Veterans Day"; five-chair, 1,033 sq ft clinic at
//   4 Sunset Way, Building B, inside the College of Dental Medicine on the
//   Henderson campus; described as the first standalone VA dental facility in
//   the nation inside a university dental school; Roseman funded and built it;
//   VA Southern Nevada runs daily operations and VA dental professionals
//   provide care; extends dental services from the VA Medical Center in North
//   Las Vegas; also a training site for students; family members can use
//   Roseman Dental & Orthodontics clinics on the campus (Roseman's own care,
//   not VA). VA-supplied figures: ~147,000 veterans in Clark, Lincoln and Nye;
//   ~129,000 eligible for VA care; ~86,000 enrolled. Quotes: Kiefer, Fields.
// - PRIMARY: VA dental care page: dental benefits are class-based; veterans
//   must apply for VA health care before using a VA dental clinic; VADIP is
//   reduced-cost dental insurance for those enrolled in VA health care or
//   CHAMPVA who don't qualify for VA dental benefits.
// - PRIMARY: VA Southern Nevada contact page: Dental 702-791-9019; main
//   702-791-9000; medical center at 6900 N. Pecos Rd., North Las Vegas.
// - Fox5 (Nov 10, 2026): on Sunset Road just west of I-11.
// OMITTED ON PURPOSE: hours, booking process, list of services, cost (none
//   stated in any source read). Fox5's "any veteran eligible for VA health
//   care" quote conflicts with VA's class-based dental rules, so the page
//   follows VA's rules. No first-person visit claim.
// IMAGERY: no first-party photo of the clinic or campus exists in the Media
//   Image Library, so the page runs photoless and the card uses its designed
//   fallback. No image-library usage records change.
// ---------------------------------------------------------------------------

const PATH = "/guides/va-dental-clinic-roseman-henderson-veterans";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const ROSEMAN_RELEASE =
  "https://www.roseman.edu/student-experience/news/nations-first-va-dental-clinic-inside-a-university-dental-school-opens-at-roseman/";
const VA_DENTAL = "https://www.va.gov/health-care/about-va-health-benefits/dental-care/";
const VA_CONTACT = "https://www.va.gov/southern-nevada-health-care/contact-us/";
const FOX5 =
  "https://www.fox5vegas.com/2026/11/11/new-henderson-clinic-brings-dental-care-closer-veterans/";

const TITLE =
  "Henderson Now Has a VA Dental Clinic: What Veterans Should Know About the New Clinic at Roseman";

const meta: StoryMeta = {
  title: "VA Dental Clinic in Henderson at Roseman University: Who Qualifies | LVINIT",
  headline: TITLE,
  description:
    "VA Southern Nevada opened a five-chair dental clinic for eligible veterans inside Roseman University's dental school on Sunset Way in Henderson. Where it is, who qualifies for VA dental care, and how to ask about an appointment.",
  path: PATH,
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "VA dental clinic in Henderson", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function VaDentalClinicRosemanHendersonPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Neighborhoods & Living",
        headline: TITLE,
        subheadline:
          "VA Southern Nevada now sees eligible veterans at a five-chair clinic inside Roseman University's College of Dental Medicine, off Sunset Road. The ribbon was cut Nov. 10.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More for veterans and for people living on the Henderson side of the valley.",
        stories: [
          {
            name: "Henderson Neighborhood Guide",
            href: "/neighborhoods/henderson",
            category: "Neighborhoods",
            dek: "How Green Valley, Anthem, Inspirada and the rest of Henderson fit together.",
          },
          {
            name: "Patriot Housing LV",
            href: "/guides/patriot-housing-lv-sunrise-manor-veteran-housing",
            category: "Local Feature",
            dek: "The veteran housing project in Sunrise Manor.",
          },
          {
            name: "Nevada State Veterans Memorial",
            href: "/guides/nevada-state-veterans-memorial-thunderbird-northwest-las-vegas",
            category: "Local Feature",
            dek: "The memorial's new home at Thunderbird Family Sports Complex.",
          },
        ],
      }}
      ctas={{
        heading: "Moving to Las Vegas after the service?",
        body:
          "Tell me where you'll work, where your VA appointments will be and what you want nearby, and I'll give you an honest read on which parts of the valley fit.",
      }}
    >
      <StoryLede
        kicker="Neighborhoods & Living"
        lead="If you're a veteran in Henderson or the southeast valley, VA dental care used to mean a drive to the VA Medical Center in North Las Vegas. Now there's a closer option. VA Southern Nevada runs a new five-chair dental clinic inside Roseman University's dental school on Sunset Way, and the ribbon was cut Nov. 10, the eve of Veterans Day. Here's where it is, who it's for, and what still isn't published."
      />

      <StorySection heading="What opened and where">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Address:</span> 4 Sunset Way,
            Building B, on Roseman University&rsquo;s Henderson campus, inside
            its College of Dental Medicine. Fox5 places it on Sunset Road just
            west of I-11.
          </li>
          <li>
            <span className="text-lvinit-black">Size:</span> 1,033 square feet
            with five dental chairs, per Roseman.
          </li>
          <li>
            <span className="text-lvinit-black">Who runs it:</span> Roseman
            paid for and built the space. VA Southern Nevada Healthcare System
            manages day-to-day operations, and VA dental professionals provide
            the care. &ldquo;Roseman built the five-chair clinic; the VA brings
            the care and the mission,&rdquo; said Michael Kiefer, the VA
            system&rsquo;s executive director.
          </li>
          <li>
            <span className="text-lvinit-black">What makes it unusual:</span>{" "}
            Roseman and the VA describe it as the first standalone VA dental
            facility in the country located inside a university dental school.
            It also doubles as a training site for dental students.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Who can use it">
        <p className="text-body-lg text-lvinit-warmgray">
          This is the part worth getting right. The clinic serves veterans who
          are eligible for <em>VA dental care</em>, and that&rsquo;s a narrower
          group than veterans enrolled in VA health care.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Per the VA, dental benefits depend on a benefits class. Veterans with
          a compensable service-connected dental condition, former prisoners
          of war, and veterans rated 100% service-connected (or paid at the
          100% rate for unemployability) can get any needed dental care. Other
          classes cover narrower situations, like one-time care shortly after
          discharge or treatment tied to a specific service-connected
          condition. You also have to be enrolled in VA health care before you
          can use a VA dental clinic.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you&rsquo;re enrolled in VA health care but don&rsquo;t qualify
          for dental benefits, the VA says you may be able to buy reduced-cost
          dental insurance through the VA Dental Insurance Program, VADIP. The
          VA&rsquo;s{" "}
          <a href={VA_DENTAL} className={extCls} target="_blank" rel="noopener noreferrer">
            dental care page
          </a>{" "}
          lays out every class.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          <span className="text-lvinit-black">Family members:</span> spouses
          and kids can&rsquo;t use the VA clinic, but Roseman says veterans&rsquo;
          families can get affordable dental and orthodontic care at its own
          Roseman Dental &amp; Orthodontics clinics on the same campus. That&rsquo;s
          Roseman&rsquo;s care, not VA care, so ask Roseman about pricing.
        </p>
      </StorySection>

      <StorySection heading="How to ask about an appointment">
        <p className="text-body-lg text-lvinit-warmgray">
          Neither Roseman nor the VA has published how appointments at the
          Henderson clinic get booked or what its hours are. The safest move
          is to go through VA Southern Nevada:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">VA Southern Nevada
            Dental:</span> 702-791-9019.
          </li>
          <li>
            <span className="text-lvinit-black">VA Southern Nevada main
            line:</span> 702-791-9000, or toll-free 888-633-7554.
          </li>
          <li>
            Or ask your VA care team whether you can be seen in Henderson
            instead of North Las Vegas.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          When I checked, VA Southern Nevada&rsquo;s online locations list
          hadn&rsquo;t added the Henderson clinic yet, so don&rsquo;t worry if
          you can&rsquo;t find it there.
        </p>
      </StorySection>

      <StorySection muted heading="Why it matters for the southern valley">
        <p className="text-body-lg text-lvinit-warmgray">
          The VA Medical Center at 6900 N. Pecos Road sits at the top of North
          Las Vegas. From Green Valley, Anthem or Inspirada that&rsquo;s a long
          trip on a weekday, and dental work often means more than one visit.
          VA Southern Nevada serves about 147,000 veterans across Clark,
          Lincoln and Nye counties, with about 86,000 enrolled in VA care,
          according to figures in Roseman&rsquo;s release. Five chairs
          won&rsquo;t change that math by itself, but for eligible veterans who
          live on this side of the valley, it&rsquo;s a real time saver.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Dr. Yessenia Fields, the VA system&rsquo;s chief of Dental Service,
          said the clinic &ldquo;combines patient care and clinical education
          in a way that has never been done before within the VA system.&rdquo;
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you&rsquo;re figuring out where to live, my{" "}
          <Link href="/neighborhoods/henderson" className={linkCls}>
            Henderson guide
          </Link>{" "}
          covers the different parts of the city, and{" "}
          <Link href="/guides/summerlin-vs-henderson" className={linkCls}>
            Summerlin vs. Henderson
          </Link>{" "}
          compares the two sides of the valley. Heads-up if you visit campus
          in December: the clinic is next door to Ethel M Chocolates, and
          Ethel M&rsquo;s{" "}
          <Link href="/guides/holiday-lights-las-vegas-2026" className={linkCls}>
            holiday cactus garden lights
          </Link>{" "}
          bring a lot of evening traffic to the area. For more on settling in
          here, start with{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Hours.</span> Not published
            anywhere I read.
          </li>
          <li>
            <span className="text-lvinit-black">Booking.</span> Whether you
            need a VA referral or can schedule directly isn&rsquo;t stated. Call
            the VA dental line.
          </li>
          <li>
            <span className="text-lvinit-black">Services.</span> Neither the VA
            nor Roseman has said which treatments are done in Henderson versus
            at the main medical center, so I&rsquo;m not listing procedures.
          </li>
          <li>
            <span className="text-lvinit-black">Eligibility wording.</span> A
            Roseman dentist told Fox5 that any veteran eligible for VA health
            care can come here. The VA&rsquo;s own rules tie dental care to a
            benefits class, so this article follows the VA&rsquo;s rules.
          </li>
          <li>
            <span className="text-lvinit-black">Cost.</span> Roseman
            didn&rsquo;t say what it spent to build the clinic.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Roseman University of Health
            Sciences</span>, release, Nov. 10, 2026.{" "}
            <a href={ROSEMAN_RELEASE} className={extCls} target="_blank" rel="noopener noreferrer">
              roseman.edu
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">U.S. Department of Veterans
            Affairs</span>, VA dental care eligibility.{" "}
            <a href={VA_DENTAL} className={extCls} target="_blank" rel="noopener noreferrer">
              va.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">VA Southern Nevada Healthcare
            System</span>, contact page.{" "}
            <a href={VA_CONTACT} className={extCls} target="_blank" rel="noopener noreferrer">
              va.gov
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 Las Vegas</span>, Nov. 10,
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
