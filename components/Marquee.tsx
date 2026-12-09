import { Fragment } from "react";
import { MARQUEE_ITEMS } from "@/lib/constants";

export default function Marquee() {
  return (
    <section className="marquee-section" aria-label="핵심 키워드 마키">
      <div className="marquee-track">
        <div className="marquee-group">
          {MARQUEE_ITEMS.map((item) => (
            <Fragment key={`m1-${item}`}>
              <span>{item}</span>
              <i aria-hidden="true">✦</i>
            </Fragment>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {MARQUEE_ITEMS.map((item) => (
            <Fragment key={`m2-${item}`}>
              <span>{item}</span>
              <i>✦</i>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
