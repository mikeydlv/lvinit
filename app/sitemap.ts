import type { MetadataRoute } from "next";

const BASE_URL = "https://www.lvinit.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    {
      url: `${BASE_URL}/neighborhoods/summerlin`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/neighborhoods/summerlin/fourth-of-july-parade`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/neighborhoods/henderson`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/neighborhoods/north-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/neighborhoods/downtown-arts-district`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/neighborhoods/southwest-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/neighborhoods/henderson/green-valley`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/neighborhoods/henderson/four-seasons-private-residences`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${BASE_URL}/guides`, changeFrequency: "weekly", priority: 0.8 },
    {
      url: `${BASE_URL}/guides/is-las-vegas-a-buyers-market`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/wayne-newton-casa-de-shenandoah-redevelopment`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-mortgage-rates-19-month-high`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/i-215-northern-beltway-trail-north-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/summerlin-parkway-trail-summerlin-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/pavilion-center-pool-olympic-size-aquatics-summerlin`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/hylo-park-north-las-vegas-sports-entertainment-district`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/hualapai-grand-teton-police-substation-park-northwest-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/sloan-lane-bridge-las-vegas-wash-east-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/new-windsor-park-north-las-vegas-93-homes`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/echo-trail-park-community-center-southwest-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/casara-west-henderson-affordable-apartments`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/patriot-housing-lv-sunrise-manor-veteran-housing`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/maryland-parkway-red-line-rtc-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/municipal-gym-downtown-summerlin`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/the-foundry-lennar-cashman-downtown-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/nevada-first-standalone-childrens-hospital-southwest-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/gholson-landing-affordable-housing-east-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/henderson-sport-and-social`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-mortgage-rates-approach-7-percent`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/water-street-district-henderson`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/fiesta-henderson-redevelopment`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/sandstone-tule-springs-north-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-home-prices-august-2026`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-mortgage-rates-september-2026`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/one-civic-center-north-las-vegas-redevelopment`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/monument-hills-northwest-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-mortgage-rates`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-housing-market`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/closing-costs-las-vegas-buyers`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/hoa-fees-las-vegas-what-to-check`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/sids-and-lids-las-vegas-home-buyers`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/buying-new-construction-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/aries-henderson`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/new-build-vs-resale-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/summerlin-vs-henderson-vs-southwest-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/summerlin-vs-henderson`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/henderson-vs-southwest-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/what-500k-buys-in-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/will-las-vegas-home-prices-drop`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-home-prices-july-2026`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-new-home-sales-july-2026`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-starter-home-prices-2026`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-down-payment-assistance-programs-2026`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/va-dental-clinic-roseman-henderson-veterans`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-convention-center-lot-outdoor-events-siegel`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/charleston-boulevard-storm-drain-arts-district-las-vegas`,
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/blm-affordable-housing-land-sales-flamingo-riley-silver-desert-estates`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/i-215-westbound-widening-stephanie-to-i-11-henderson`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/ko-knudson-middle-school-new-campus-st-louis-avenue-las-vegas`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/vegas-loop-downtown-las-vegas-tunnel-expansion`,
      lastModified: new Date("2026-12-06"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/arts-district-robotaxi-charging-yard-main-street-las-vegas`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/driverless-uber-las-vegas-motional-robotaxi`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/costco-skye-canyon-park-drive-i-11-northwest-las-vegas`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/northwest-regional-park-log-cabin-el-capitan-las-vegas`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/west-flamingo-senior-center-expansion-spring-valley-las-vegas`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/beltway-trail-charleston-undercrossing-summerlin-las-vegas`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/nevada-dmv-silverado-office-henderson-closed-south-las-vegas`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/holiday-lights-las-vegas-2026`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/las-vegas-nonfunctional-grass-ban-2027-fines-2028`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/ccsd-facility-master-plan-school-consolidations-las-vegas`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/opportunity-village-northwest-campus-bettys-village-north-las-vegas`,
      lastModified: new Date("2026-11-23"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/binions-horseshoe-sign-neon-museum-relighting-downtown-las-vegas`,
      lastModified: new Date("2026-11-22"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/sloan-junction-industrial-master-plan-south-las-vegas`,
      lastModified: new Date("2026-11-21"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/life-time-durango-opening-southwest-las-vegas`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/mountains-edge-recreation-center-regional-park-phase-ii-southwest-las-vegas`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/lorenzi-park-tennis-center-central-las-vegas`,
      lastModified: new Date("2026-11-18"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/iron-mountain-road-extension-decatur-closure-northwest-las-vegas`,
      lastModified: new Date("2026-11-17"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/lee-canyon-2026-27-season-west-bowl-las-vegas`,
      lastModified: new Date("2026-11-16"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/red-rock-legacy-trail-summerlin-las-vegas`,
      lastModified: new Date("2026-11-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/unrivaled-sports-park-freedom-park-east-las-vegas`,
      lastModified: new Date("2026-11-14"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/blue-diamond-wash-trail-southwest-las-vegas`,
      lastModified: new Date("2026-11-13"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/nevada-state-veterans-memorial-thunderbird-northwest-las-vegas`,
      lastModified: new Date("2026-11-12"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/third-street-arts-campus-downtown-las-vegas`,
      lastModified: new Date("2026-11-11"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/desert-pines-golf-course-redevelopment-east-las-vegas`,
      lastModified: new Date("2026-11-10"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/clark-county-short-term-rental-license-2027`,
      lastModified: new Date("2026-11-10"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/zillow-down-payment-assistance-nevada`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/nevada-property-tax-abatement-resale-buyers`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides/moving-to-las-vegas`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/first-summer-in-vegas`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    { url: `${BASE_URL}/search`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
