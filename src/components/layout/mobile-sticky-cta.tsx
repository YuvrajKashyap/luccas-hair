"use client";

import { contactLinks, getSquareBookingHref } from "@/data/business";
import { Icon } from "@/components/ui/icons";
import { TrackableLink } from "@/components/ui/trackable-link";

export function MobileStickyCta() {
  return (
    <div className="mobile-cta">
      <div className="mobile-cta__inner">
        <TrackableLink
          href={getSquareBookingHref()}
          eventName="booking_click"
          metadata={{ placement: "mobile_sticky_cta" }}
          className="home-button home-button--primary mobile-cta__book"
        >
          <Icon name="calendar" />
          <span>Book</span>
        </TrackableLink>
        <TrackableLink
          href={contactLinks.text}
          eventName="text_click"
          metadata={{ placement: "mobile_sticky_cta" }}
          className="home-button home-button--secondary mobile-cta__text"
        >
          <Icon name="message" />
          <span>Text</span>
        </TrackableLink>
      </div>
    </div>
  );
}
