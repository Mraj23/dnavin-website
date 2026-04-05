"use client";

import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    year: "1970",
    title: "Company Established",
    description:
      "D. Navinchandra and Company was established.",
  },
  {
    year: "1982",
    title: "Manufacturing Begins",
    description:
      "Started manufacturing, specialising in small diamonds.",
  },
  {
    year: "2000",
    title: "Market Leadership",
    description:
      "D. Navinchandra (and associates) became leading manufacturers in smalls, Russian, and Argyle goods.",
  },
  {
    year: "2011",
    title: "Small Fine Makes",
    description:
      "Started manufacturing small fine makes.",
  },
  {
    year: "2013",
    title: "Strategic Manufacturing Units",
    description:
      "Established manufacturing units with a strategic goal of focusing solely on fine makes and specialty cuts.",
  },
  {
    year: "2014",
    title: "De Beers Sightholder",
    description: "Became De Beers Sightholder.",
  },
  {
    year: "2021",
    title: "25 Years in Industry",
    description:
      "D. Navinchandra Gems founder celebrates 25 years in the diamond industry.",
  },
];

export default function Timeline() {
  return (
    <div className="dng-timeline-shell">
      <VerticalTimeline
        className="dng-timeline"
        layout="2-columns"
        lineColor="rgba(17, 17, 17, 0.18)"
        animate
      >
        {events.map((event, index) => {
          const isLeft = index % 2 === 0;

          return (
            <VerticalTimelineElement
              key={`${event.year}-${event.title}`}
              position={isLeft ? "left" : "right"}
              date=""
              icon={<span className="sr-only">{event.year}</span>}
              iconStyle={{
                background: "#111111",
                color: "#111111",
                boxShadow: "0 0 0 5px rgba(17, 17, 17, 0.08)",
              }}
              contentStyle={{
                background: "transparent",
                boxShadow: "none",
                padding: 0,
              }}
              contentArrowStyle={{ display: "none" }}
              intersectionObserverProps={{
                rootMargin: "0px 0px -80px 0px",
                triggerOnce: true,
              }}
            >
              <article
                className={`dng-timeline__content ${
                  isLeft
                    ? "dng-timeline__content--left"
                    : "dng-timeline__content--right"
                }`}
              >
                <span className="dng-timeline__year">{event.year}</span>
                <div className="dng-timeline__title">{event.title}</div>
                <div className="dng-timeline__description">{event.description}</div>
              </article>
            </VerticalTimelineElement>
          );
        })}
      </VerticalTimeline>
    </div>
  );
}
