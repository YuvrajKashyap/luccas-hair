# Mockup Notes

## Current Mockup Strategy

The next phase should generate page mockups before final UI implementation. Mockups should define layout, visual hierarchy, content structure, asset direction, and booking emphasis before placeholder pages are replaced.

Final implementation should follow approved mockups one page at a time.

## Priority Pages

- Home.
- Services.
- Products.
- FAQ / Policies.

Book, About, and Contact are not standalone pages in the current scope. Booking should be represented through the primary external Square CTA.

Future mockups can cover Product Detail, Gallery, Testimonials, Memberships, Gift Cards, Blog / Style Journal, and Client Portal if those features are approved.

## Desktop And Mobile Reminder

Each core page should have desktop and mobile mockup coverage before implementation. Booking access must remain obvious on both desktop and mobile.

## Implementation Instruction

Final implementation should be based on selected reference mockups one page at a time. Do not build the full site from vague direction alone. Confirm page structure, assets, and content needs before turning each mockup into code.

Use `docs/mockup-plan.md` as the source for mockup order, asset extraction notes, and the rule that each page gets one selected reference mockup before implementation.

## Phone review, 2026-12-15

The existing storefront artwork and typography carry over to a centered portrait layout through 680px. Keep the illustrated barber clear of the headline and show Tony Lucca, the city, cut price and duration above the persistent Book and Text controls. Center the illustrated footer logo above Quick Links on phones. The booking control goes straight to Square, including before hydration. The existing desktop booking flow is unchanged.

In-app browser checks covered 320 × 568, 390 × 844 and 430 × 932, plus a desktop navigation check. The price link opened Services, carousel buttons changed cards, FAQ expanded, and the sticky link opened Lucca on Square with Cuts listed at $20 for 20 minutes. No appointment was created. The optimized home hero returned 53,326 bytes as WebP locally. Lint, typecheck and production build passed.

Before launch, check physical iPhone and Android touch scrolling, safe areas and SMS handoff. Confirm the suite, any additional services and prices, and the final policies with Lucca.

## Public copy, 2026-12-18

Use Lucca for short references and retain Tony Lucca for the full name, including in accessible labels and metadata. Keep the final-price question out of the FAQ.
