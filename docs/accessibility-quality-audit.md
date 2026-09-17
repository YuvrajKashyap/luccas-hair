# Accessibility and site-quality audit

Reviewed locally on 2026-09-17 from `origin/main` at `4144abf`, with fixes present only in the `audit-accessibility` worktree. The live site was used for read-only context; no production booking, message, deployment, or content submission was made. WCAG 2.2 AA was used as a practical review target, not a conformance or legal-compliance claim.

## Tested scope

- Public routes: Home, Services, Products, FAQ / Policies, and Book.
- Headless Chrome desktop and phone layouts at 320 and 390 CSS px, plus 1280 px footer behavior.
- Keyboard skip navigation, booking handoff, FAQ disclosure, and phone carousel scrolling.
- Automated axe scans for the default desktop and phone state of each public route.
- Reduced-motion behavior and whether the offstage phone booking dock stays out of keyboard focus.
- Local lint, TypeScript, production build, and dependency audit.

Run the repeatable browser checks with `npm run test:a11y`. These tests inspect real rendered pages but cover a sample of states, not every WCAG criterion. They never finish a Square booking.

## Changes made in the isolated checkout

1. Added a visible-on-focus skip link and a focusable main target on all public routes.
2. Hid the offstage phone Book/Text dock from keyboard and assistive-technology navigation; kept it available when shown.
3. Made the phone services carousel a named, keyboard-scrollable region without adding a desktop tab stop.
4. Reflowed the shared footer earlier so its directions link does not cause page-level horizontal overflow at 1280 px.
5. Honored reduced-motion preference for document smooth scrolling and declared the intended smooth-scroll behavior to Next.js.
6. Replaced footer links labeled Privacy Policy and Terms of Service, which did not lead to those documents, with an accurate FAQ & Policies link. No legal text was invented.
7. Updated the local Next.js dependency floor and lockfile to a patched 16.3.5 release; the local `npm audit` result is zero known advisories. This has not been deployed.

## Open owner decisions and verification gaps

- **Business hours:** The website says Tuesday to Saturday, 10 AM to 5 PM. The current Square booking page shows Thursday until 5:30 PM and Saturday 9 AM to 4:30 PM. Ask Tony which hours are authoritative before changing the website.
- **Service facts:** Square visibly lists Cuts at $20 for 20 minutes. The Services page also describes several included services as `FREE`; confirm those claims with Tony before editing prices or inclusions.
- **Legal/privacy content:** The site uses analytics and links to Square. Real privacy or terms text, if required, needs owner-approved content and jurisdiction-specific review. The relabeling above does not replace those documents.
- **Assistive technology:** No real screen-reader, speech-control, or disabled-user task session was completed. Accessibility-tree and axe results do not substitute for that work.
- **Visual contrast:** Automated checks found no issues in sampled default states, but text over photography, focus/hover states, and browser-specific rendering still need manual contrast verification.
- **Browsers and devices:** Safari, Firefox, physical phones, high-contrast/forced-colors mode, text-spacing overrides, and actual browser zoom were not exhaustively tested.
- **External journey:** The Square destination was checked read-only. Final service selection, form validation, payment, and confirmed booking were intentionally not submitted or certified.
- **Performance:** No field Core Web Vitals dataset or measured performance improvement was established in this pass.
- **Formatting:** The repository-wide Prettier check already flags many existing files. This work does not mass-format unrelated code.

## Before any push or deployment

1. Obtain Tony's confirmation on hours, service inclusions, and any legal copy.
2. Review the isolated diff against the four uncommitted UI files in the main checkout before integrating. Preserve those edits.
3. Repeat lint, typecheck, build, browser checks, and dependency audit on the final merged state.
4. Manually traverse the main booking path with keyboard and at least one screen reader/browser pair; inspect phone and desktop screenshots at full size, including reduced motion and zoom.
5. Push only after explicit approval, then verify the live deployment and Square handoff without placing a real appointment.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [W3C WCAG-EM 2](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/), [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing).
