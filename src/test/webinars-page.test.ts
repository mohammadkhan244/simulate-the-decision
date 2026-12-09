import { describe, expect, it } from "vitest";

import webinarsHtml from "@/site/webinars.html?raw";

describe("Webinars page testimonials", () => {
  it("preserves every original testimonial", () => {
    expect(webinarsHtml).toContain('class="testimonial-wall"');
    expect(webinarsHtml).toContain("Sandra Macele");
    expect(webinarsHtml).toContain("Greg Parker");
    expect(webinarsHtml).toContain("Sheli Francis");
    expect(webinarsHtml).toContain("Skipper Chong Warson");
    expect(webinarsHtml).toContain("Jasmine Ibrahim");
    // Matches both plain cards and the new ones carrying a size modifier class.
    // Jasmine's short quote is shown twice: above the calendar and below it.
    expect(webinarsHtml.match(/<figure class="testimonial-slide/g)).toHaveLength(7);
    // Full quotes start collapsed behind Read more, not visible in the wall.
    expect(webinarsHtml).toContain('<span class="quote-full" hidden>');
  });

  it("adds the two new quotes word for word, with a 48px portrait each", () => {
    expect(webinarsHtml).toContain(
      "The workshop creates space for you to write before you've worked everything out - which, for someone who analyses everything, is quite an achievement.",
    );
    expect(webinarsHtml).toContain(
      "A low-pressure way to write a short story/snippet and see where your imagination takes you, being a writer isn't required",
    );
    expect(webinarsHtml).toContain("Founder of Inner Echo | Voice &amp; Emotion Interpretation");
    expect(webinarsHtml).toContain("Strategist + designer");
    for (const name of ["Sheli Francis", "Skipper Chong Warson"]) {
      expect(webinarsHtml).toContain(`alt="${name}" width="48" height="48"`);
    }
    // The 48px size is scoped to the new cards, so the earlier 56px portraits stay as they were.
    expect(webinarsHtml).toContain(".testimonial-slide--sm cite img{width:48px;height:48px}");
  });

  it("adds Jasmine Ibrahim's quote word for word with a 48px portrait", () => {
    expect(webinarsHtml).toContain(
      "The emphasis is on the imagination, not the writing. These sessions are a great way to get this muscle developed.",
    );
    expect(webinarsHtml).toContain("Founder, WithJasmine LLC");
    expect(webinarsHtml).toContain('alt="Jasmine Ibrahim" width="48" height="48"');
  });

  it("shows the short quotes above the calendar and the longer ones below it", () => {
    const calendarAt = webinarsHtml.indexOf('<section class="calendar-section"');
    expect(calendarAt).toBeGreaterThan(-1);
    const above = (name: string) =>
      webinarsHtml.slice(0, calendarAt).split(`aria-label="${name}"`).length - 1;
    const below = (name: string) =>
      webinarsHtml.slice(calendarAt).split(`aria-label="${name}"`).length - 1;
    // The row above the calendar holds the three short quotes.
    expect(
      webinarsHtml
        .slice(webinarsHtml.indexOf('id="webinar-quotes-top"'), calendarAt)
        .match(/<figure class="testimonial-slide/g),
    ).toHaveLength(3);
    for (const name of ["Sheli Francis", "Skipper Chong Warson", "Jasmine Ibrahim"]) {
      expect(above(name)).toBe(1);
    }
    for (const name of ["Sandra Macele", "Greg Parker"]) {
      expect(below(name)).toBe(1);
    }
    // Jasmine's quote is short, so it also sits above the calendar with the others.
    expect(below("Jasmine Ibrahim")).toBe(1);
  });

  it("adds Johne Cook's quote word for word with sage initials instead of a photo", () => {
    expect(webinarsHtml).toContain(
      "It's not another session arguing for or against AI. Mo has you write your way into the question, and your story answers it more honestly than your opinions would. I came out knowing exactly where my line is.",
    );
    expect(webinarsHtml).toContain("Novelist");
    expect(webinarsHtml).toContain(
      '<span class="testimonial-initials" aria-hidden="true">JC</span>',
    );
    expect(webinarsHtml).toContain("--testimonial-initials-bg:#afbeb1");
    expect(webinarsHtml).toContain("--testimonial-initials-ink:#0c1012");
    // No portrait for this card: the initials stand in for one.
    expect(webinarsHtml).not.toContain('alt="Johne Cook"');
    // He is added after the existing cards, in the wall below the calendar only.
    const calendarAt = webinarsHtml.indexOf('<section class="calendar-section"');
    expect(webinarsHtml.slice(0, calendarAt).split('aria-label="Johne Cook"').length - 1).toBe(0);
    expect(webinarsHtml.slice(calendarAt).split('aria-label="Johne Cook"').length - 1).toBe(1);
  });

  it("never forces horizontal scroll at 360px", () => {
    // A 320px minimum track would overflow a 360px phone once page padding is taken off.
    expect(webinarsHtml).toContain("minmax(min(100%,320px),1fr)");
    expect(webinarsHtml).not.toContain("minmax(320px,1fr)");
  });

});
