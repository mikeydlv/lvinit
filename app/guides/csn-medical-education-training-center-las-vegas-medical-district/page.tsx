import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / MEDICAL DISTRICT: CSN Medical Education and Training
// Center at Shadow Lane and Wellness Way. Built by the LVINIT Daily Publisher
// (2027-01-01) from Local Radar fallback #1,
// LR-CSN-MEDICAL-EDUCATION-TRAINING-CENTER.
//
// FACT DISCIPLINE (all read 2027-01-01):
// - PRIMARY: City Council agenda and packet, Jan 6, 2027, item 17, with the
//   federal Notice of Award: site, $7M, $19,305,840 RDA match, $26,305,840
//   budget, award period.
// - PRIMARY: Board of Regents briefing BOR-13 and minutes, March 5-6, 2026:
//   four stories, ~34,000 sq ft, childcare, lease, equipment, ESL/GED, the
//   $11.5M request, $17M city share. Information-only item, no Regents vote.
// - PRIMARY: City presentation, Aug 20, 2025 (OWINN): list of training fields.
// - City blog on the UNLV medical building: who anchors the district.
// - CSN healthcare page and fall 2026 Westside flyer: current classes, phone.
// NOT CLAIMED: the council vote, a start or opening date, whether the March
//   2026 design is final, who can use the childcare, tuition. The packet shows
//   two award numbers, so neither is printed. Nov 30, 2031 is the grant's end
//   date, not an opening date. Las Vegas Sun stories were paywalled, not used.
// IMAGERY: no first-party photo of the Medical District exists. Photoless
//   hero, editorial cover. No image-library usage applies.
// REFRESH: after the Jan 6 vote, and when a start date is announced.
// ---------------------------------------------------------------------------

const PATH =
  "/guides/csn-medical-education-training-center-las-vegas-medical-district";
const TITLE =
  "A Medical Job Training Center With Childcare Is Planned Near UMC";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  agenda: "https://lasvegas.primegov.com/Public/CompiledDocument/63127",
  packet: "https://lasvegas.primegov.com/Public/CompiledDocument/63132",
  regents:
    "https://nshe.nevada.edu/html/wp-content/uploads/file/BoardOfRegents/Agendas/2026/03-mar-mtgs/ref/bor/BOR-13.pdf",
  minutes:
    "https://nshe.nevada.edu/html/wp-content/uploads/Board-of-Regents/minutes/2026/03.05-03.06%20.26_BOR.pdf",
  city2025:
    "https://owinn.nv.gov/wp-content/uploads/2025/08/Workforce-Development-in-the-City-of-Las-Vegas-Presentation-08.20.25.pdf",
  district:
    "https://www.lasvegasnevada.gov/News/Blog/Detail/medical-education-building-opens",
  csnHealth: "https://www.csn.edu/dwed-healthcareahaems",
  flyer: "https://news.csn.edu/wp-content/uploads/2026/08/WETC-August.pdf",
};

const meta: StoryMeta = {
  title: "CSN Medical Training Center: Las Vegas Medical District Plan | LVINIT",
  headline: TITLE,
  description:
    "CSN and the City of Las Vegas plan a four-story medical training center with childcare at Shadow Lane and Wellness Way. What's planned, who pays, and what isn't set yet.",
  path: PATH,
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "CSN medical training center", path: PATH },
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

export default function CsnMedicalTrainingCenterPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The College of Southern Nevada would teach short healthcare courses in the Las Vegas Medical District, with a childcare center downstairs. A $7 million federal grant goes to the City Council on January 6.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's being built around the center of the city.",
        stories: [
          {
            name: "Desert Pines",
            href: "/guides/desert-pines-golf-course-redevelopment-east-las-vegas",
            category: "Growth & Development",
            dek: "The old golf course where CSN plans its Eastside training center.",
          },
          {
            name: "Marble Manor",
            href: "/guides/marble-manor-redevelopment-historic-westside-las-vegas",
            category: "Growth & Development",
            dek: "What's replacing 1953 public housing on the Historic Westside.",
          },
          {
            name: "The valley's first standalone children's hospital",
            href: "/guides/nevada-first-standalone-childrens-hospital-southwest-las-vegas",
            category: "Growth & Development",
            dek: "The other big healthcare project, in the southwest.",
          },
        ],
      }}
      ctas={{
        heading: "Moving here for a healthcare job?",
        body: "Tell me which hospital or clinic you'll be working at and what your shifts look like. I'll help you figure out which parts of town make sense.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you've wanted to get into healthcare but can't spend years in school or find someone to watch your kids, this one is worth following. The College of Southern Nevada and the City of Las Vegas want to build a medical job training center at Shadow Lane and Wellness Way, in the Las Vegas Medical District. The plan puts a childcare center on the first floor and classrooms above it. There's no construction start or opening date yet."
      />

      <StorySection heading="What's planned">
        <p className={pCls}>
          The site is three-quarters of an acre of city-owned land on the
          southeast corner of Shadow Lane and Wellness Way. CSN laid out the
          building in a{" "}
          <Ext href={SRC.regents}>March 2026 briefing</Ext> to the Board of
          Regents, which oversees Nevada&rsquo;s public colleges:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>Four stories and about 34,000 square feet.</li>
          <li>A full-service childcare center on the first floor.</li>
          <li>Classrooms, labs and faculty offices on the top three floors.</li>
          <li>
            CSN would run it on a long-term lease and supply the equipment and
            instructors.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          That&rsquo;s the March version. The documents going to the City
          Council now don&rsquo;t describe the building, so the details could
          still change.
        </p>
      </StorySection>

      <StorySection muted heading="What you could train for">
        <p className={pCls}>
          These are short programs for entry-level jobs, the people who draw
          blood, run dialysis machines and clean surgical instruments. A{" "}
          <Ext href={SRC.city2025}>2025 city presentation</Ext> listed these
          fields:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>Medical, dental and certified nursing assistant.</li>
          <li>Phlebotomist and IV technician.</li>
          <li>Dialysis, ophthalmic and central sterile technician.</li>
          <li>School health assistant and documentation specialist.</li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          CSN also plans to teach English as a second language and basic
          education there. It says many students could work on a GED and a job
          certificate at the same time.
        </p>
      </StorySection>

      <StorySection heading="Why put it there">
        <p className={pCls}>
          Students would be close to the employers.{" "}
          <Ext href={SRC.district}>University Medical Center and Valley Hospital</Ext>{" "}
          anchor the Medical District, and UNLV&rsquo;s medical school is there,
          too. CSN&rsquo;s president told the Regents that
          internships and apprenticeships would be within walking distance.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The childcare is there for a reason, too. CSN calls it one of the
          biggest barriers for single parents who want to train for a new job.
          What we don&rsquo;t know is whether only students could use it or
          whether hospital workers and neighbors could as well.
        </p>
      </StorySection>

      <StorySection muted heading="Who's paying">
        <p className={pCls}>
          The federal grant is smaller than what CSN said it would ask for. In
          March, the plan was to seek $11.5 million. The award is $7 million.
          Here&rsquo;s the approved budget in the{" "}
          <Ext href={SRC.packet}>council packet</Ext>:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>
            <span className="text-lvinit-black">$7,000,000</span> from the U.S.
            Economic Development Administration.
          </li>
          <li>
            <span className="text-lvinit-black">$19,305,840</span> in local
            matching money, from the city&rsquo;s redevelopment funds.
          </li>
          <li>
            <span className="text-lvinit-black">$26,305,840</span> in total, for
            construction and contingencies.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          In March, the city&rsquo;s share was listed at $17 million, and CSN
          said the city had agreed to cover any extra construction costs.
          Furniture and equipment are separate. CSN plans to look for federal or
          state money for those.
        </p>
      </StorySection>

      <StorySection heading="What happens next">
        <p className={pCls}>
          The City Council meets Wednesday, January 6, at 9 a.m. at City Hall,
          495 S. Main Street. The grant is{" "}
          <Ext href={SRC.agenda}>item 17 on the agenda</Ext>. The city manager
          has already accepted the money, and the council is being asked to
          ratify that. City staff recommends it.
        </p>
        <p className={`mt-5 ${pCls}`}>
          You may see November 30, 2031 attached to this project. That&rsquo;s
          when the federal grant period ends. It isn&rsquo;t an opening date, and
          we haven&rsquo;t found one.
        </p>
      </StorySection>

      <StorySection muted heading="You don't have to wait for the building">
        <p className={pCls}>
          CSN already teaches some of this. Its{" "}
          <Ext href={SRC.csnHealth}>healthcare workforce page</Ext> lists
          dialysis technician, school health assistant and community health
          worker training. The school health course is 75 hours over four weeks.
        </p>
        <p className={`mt-5 ${pCls}`}>
          All three were on the{" "}
          <Ext href={SRC.flyer}>fall 2026 schedule</Ext> at the Westside
          Education &amp; Training Center, which CSN and the city opened in
          2025. The flyer said tuition assistance was available for them. Call
          CSN&rsquo;s healthcare program at 702-651-4495 to ask about the next
          start dates and what you&rsquo;d pay.
        </p>
        <p className={`mt-5 ${pCls}`}>
          A third center is planned for the east side, at the former{" "}
          <Link
            href="/guides/desert-pines-golf-course-redevelopment-east-las-vegas"
            className={linkCls}
          >
            Desert Pines golf course
          </Link>
          . If you&rsquo;re new in town and still working out where to live, start
          with our{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,{" "}
            <Ext href={SRC.agenda}>City Council agenda, Jan. 6, 2027</Ext> and{" "}
            <Ext href={SRC.packet}>
              meeting packet with the federal award notice (large PDF)
            </Ext>
          </li>
          <li>
            <span className="text-lvinit-black">Nevada Board of Regents</span>,{" "}
            <Ext href={SRC.regents}>CSN briefing paper</Ext> and{" "}
            <Ext href={SRC.minutes}>minutes, March 5&ndash;6, 2026</Ext>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,{" "}
            <Ext href={SRC.city2025}>
              workforce development presentation, Aug. 20, 2025
            </Ext>
          </li>
          <li>
            <span className="text-lvinit-black">CSN</span>,{" "}
            <Ext href={SRC.csnHealth}>healthcare workforce programs</Ext> and{" "}
            <Ext href={SRC.flyer}>fall 2026 Westside class schedule</Ext>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
