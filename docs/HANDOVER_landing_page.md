# Landing Page & Auth — Development Handover

**Branch base:** `feature/scaffold`
**Related docs:** `Project_Onboarding_Guide.docx` (branching strategy, Definition of Done, API contract, environment setup) — this doc extends that one, doesn't replace it.

---

## 1. Scope for this sprint

Building now:
- Landing page (nav, hero, segment cards, how-it-works, footer)
- Login / Signup / Logout — fully functional, wired to the real API
- A logged-in placeholder view (post-login "dashboard preview")

**Not building this sprint:**
- "Book a walkthrough" and "Request a demo" buttons are **static / non-actionable** — no backend, no modal, no form logic. They should render but do nothing when clicked (no console errors).
- The multi-step walkthrough form (team size / date / time) shown in the design file — **skip entirely**, it's not in scope.
- No email verification flow.
- No live data wiring for the Finance or Resource segment cards — see note below.

**Important context on scope:** the landing page markets three segments (Finance, Quality, Resource), but only **Crack Intelligence** and **Defect Volume Intelligence** (both under Quality) are real, working modules this sprint. Finance and Resource are intentional platform-vision messaging — build them as static content, not as features with real data behind them.

---

## 2. Assets provided

- `Contech_Landing_Page_v2__Standalone_.html` — open directly in a browser to click through the interactive design reference
- This handover doc
- `Project_Onboarding_Guide.docx` — branching strategy, Definition of Done, API contract, environment setup (already shared)

---

## 3. Important — how to use the HTML file

The HTML export was built with **Claude Design** and uses its internal templating syntax:
```
value="{{ signupName }}"
sc-camel-on-change="{{ setSignupName }}"
```
This is **not React and not production code.** Do not copy-paste markup from it.

Use it only as a reference for:
- Visual layout and spacing
- Copy/wording
- Interaction states (hover, error, logged-in view)

Rebuild every screen as real React components in `frontend/`, wired to the actual FastAPI endpoints documented in the onboarding guide.

---

## 4. Component breakdown & branch mapping

| Section | Component | Branch | Notes |
|---|---|---|---|
| Nav (logged-out) | `Navbar` | `feature/landing-page` | Log in / Sign up buttons |
| Nav (logged-in) | `Navbar` (auth state) | `feature/login-ui` | Swaps to profile menu + Log out |
| Hero | `Hero` | `feature/landing-page` | "Start free" is real; "Book a walkthrough" is static |
| Portfolio overview cards | `PortfolioPreview` | `feature/landing-page` | Static/illustrative only — no data binding |
| Segment cards | `SegmentCards` | `feature/landing-page` | Quality cards can link to real modules later; Finance/Resource are messaging-only |
| How it works | `HowItWorks` | `feature/landing-page` | Static content |
| Footer | `Footer` | `feature/landing-page` | Static |
| Login modal | `LoginForm` | `feature/login-ui` | `POST /api/auth/login` |
| Signup modal | `SignupForm` | `feature/login-ui` | `POST /api/auth/signup` — fields: name, email, password only (no company field) |
| Logged-in placeholder | `DashboardPreview` | `feature/login-ui` | Blurred placeholder + "coming soon" card; Log out calls `POST /api/auth/logout` (client discards token) |
| Final CTA buttons | — | `feature/landing-page` | "Request a demo" is static, no handler needed |

---

## 5. Definition of Done — additions for this handover

- [ ] Nav correctly shows Log in/Sign up when logged out, and profile + Log out when logged in
- [ ] Hero, segment cards, how-it-works, and footer match the design reference for copy and layout
- [ ] "Book a walkthrough" and "Request a demo" render but are non-functional — no console errors on click
- [ ] Segment cards for Finance/Resource are static — confirm no API calls are made for them
- [ ] Logged-in placeholder view matches the design reference (blurred cards + "coming soon" message)
- [ ] Logout clears the token and redirects to the logged-out landing page
- [ ] Verified on both desktop and mobile widths (the design reference is desktop-first)

---

## 6. Reference — already covered in the Contributor Onboarding Guide

Don't duplicate these — refer back to that doc:
- Full API contract (signup / login / me / logout)
- Branching strategy diagram and PR flow
- Environment setup (Docker, `.env`, verifying `/health` and `/docs`)
