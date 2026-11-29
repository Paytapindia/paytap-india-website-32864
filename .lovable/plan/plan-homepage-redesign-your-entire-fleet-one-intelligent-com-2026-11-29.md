# Plan: Homepage Redesign — "Your entire fleet. One intelligent command centre."

Rebuild the homepage as one continuous story following the Master Creative Brief, inside the existing app (same framework, routes, checkout, admin, tracking). Minimal, Apple-like restraint stays the rule: one accent (magenta) for key moments, generous whitespace, alternating light and navy sections.

## Page flow (in order)

```text
01 Hero (light)            → headline, 2 CTAs, vehicle + real Paytap tag + AI interface composition
02 Tap story (navy, sticky)→ Vehicle → Tap at pump → Authorisation path → Recorded → Connected fleet
03 Vehicle profile (light) → MH12 AB 4521 with tabs: Payments, Fuel, Driver, Trips, Expenses
04 AI Fleet Manager (navy) → 6 suggested questions, animated answers with cards/charts (labelled "Illustrative demo")
05 Command centre (light)  → central hub, selectable areas (Fleet, Drivers, Payments, FASTag, Fuel, GPS, Trips, Expenses, Bills, Reports, AI)
06 Four intelligences      → Fleet / Financial / Operational / AI workflows, each with its own small visual
07 Vehicle financials      → illustrative monthly P&L for one vehicle + AI note
08 Control & trust (navy)  → Command → Analysis → Rules → Approval → Action → Record
09 Built for               → six industries, problem + outcome each
10 Scale                   → 5 → 50 → 500+ switcher
11 See Paytap in action    → existing YouTube video gallery (kept, mobile auto-slide kept)
12 Trust & infrastructure  → RBI-authorised PPI partner (unnamed), RuPay, controls, roles
13 Final CTA (navy)        → "Your fleet deserves more than another dashboard."
14 Footer                  → existing footer, links checked against brief
```

## Content rules
- All sample figures labelled illustrative; no invented customers, stats, certifications or live AI claims.
- Payments described as subject to balance, spending rules and issuer authorisation.
- AI Business Manager mentioned only as in-development; AI Fleet Manager is the hero product.
- Real Paytap tag/sticker images from the project are used for the tag reveal and tap scenes.
- "Book a Personalised Demo" opens the existing contact form; "Activate" links keep current destinations.

## Mobile
Single-column, the tap story becomes a vertical step list (no scroll hijacking), swipeable tabs, existing sticky CTA kept, reduced-motion respected, no horizontal overflow.

## Technical details
- `src/pages/Index.tsx`: new section order; below-fold sections lazy-loaded.
- New components in `src/components/home/`: `HeroV2`, `TapStory` (sticky scroll via IntersectionObserver + CSS, no new animation library), `VehicleProfile`, `AIFleetManager`, `CommandCentreHub`, `IntelligencePillars`, `VehicleFinancials`, `ControlTrust`, `BuiltFor`, `ScaleSection`, `TrustInfrastructure`, `FinalCTA`.
- Reuse `CompanyVideoGallery`, `FooterSection`, `StickyMobileCTA`, `ContactFormModal`, Recharts for small charts, existing tag images in `src/assets`.
- Old home sections (`ProblemTransformationSection`, `IntelligenceAndAIDemo`, etc.) removed from the homepage; files kept until confirmed unused elsewhere. Current `HomeHero` Command Centre carousel folded into section 04/05.
- Navbar: Platform, AI Fleet Manager, How It Works, Solutions, Resources + "Book a Demo".
- SEO: update title/description/OG for AI fleet management intent; keep canonical https://paytap.co.in/.
- Verify in browser at 390, 768 and 1440px, all interactions, no overflow; update roadmap.md and AGENTS.md.
