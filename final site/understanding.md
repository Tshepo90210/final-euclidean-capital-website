# Euclidean Capital — Project Understanding & Implementation Blueprint

> **Status:** Discovery & Alignment (no application code written yet)  
> **Target Directory:** `c:\Users\kwena\Downloads\euclidean capital\final site\`  
> **Target Stack:** React + Vite + Tailwind CSS + GSAP (`ScrollTrigger` for scrollytelling & scroll choreography) + React Router  
> **Design References Reviewed:**
> - Current HTML/CSS/JS prototype (`index.html`, `about.html`, `approach.html`, `insights.html`, `contact.html`, `research.html`, `assets/brand.css`, `assets/system.css`, `assets/layout/layout.css`, `assets/brand.js`)
> - Figma Mid-Fidelity Design (`EUCLIDEAN CAPITAL MID FIDELITY DESIGN` — 6 Desktop Frames `Desktop - 1` through `Desktop - 6` captured in `.taste-skill/figma/`)
> - Uploaded Brand & Media Assets in `final site/assets/`

---

## 1. Brand & Business Understanding

**Euclidean Capital (Pty) Ltd** is an independent, black-owned South African institutional asset management firm established in 2023 and headquartered at 1 Discovery Place, Sandton, Johannesburg, Gauteng, 2196, South Africa.

- **Core Investment Thesis:** Dispassionate, style-agnostic active investment management delivering consistent alpha through rigorous top-down sovereign/geoeconomic intelligence combined with bottom-up forensic balance-sheet research across multiple time horizons (tactical, fundamental, and structural).
- **Dual-Arena Coverage:**
  1. **Public Securities / Listed Equities:** Bi-directional long/short and core equity mandates across South African (JSE) and Sub-Saharan African exchanges, with systematic factor neutralisation, forensic accounting screens, and dynamic cash buffering.
  2. **Unlisted Capital & Direct Real Assets:** Non-correlated, cash-generative private enterprises, strategic infrastructure, and socio-economic real property with direct board governance, inflation-protected yields, and B-BBEE transformation value.
- **Leadership & Institutional Pedigree:** Partners with backgrounds across **S&P Global**, **Bloomberg**, **Coronation Fund Managers**, **Steyn Capital**, and **Renaissance Capital**:
  - **Sibo Khumalo** — Chief Executive Officer & Chief Investment Officer
  - **Langa Malimela** — Chief Research Officer & Executive Director
  - **Bryan Shuping** — Executive Chairman
- **Regulatory Standing:** Authorized Juristic Representative operating under an approved Category II Financial Services Provider (FSP) license (FSCA, FAIS, POPIA Act 4 of 2013, PAIA Section 51, COI, and TCF / FAIS Ombud compliance).

---

## 2. Visual System, Typography & Asset Inventory

### 2.1 Colour Palette & Atmospheric Ground
Derived from `assets/brand.css` and the Figma frames:
- **Dark Navy (`#12182B`):** Primary ground, header bar, and footer.
- **Dark Gray Blue (`#222C41`):** Raised panels, inquiry container, subtle card surfaces.
- **Gray Azure (`#476B87`):** 1px structural rules and hairline dividers.
- **Muted Blue (`#749DCB`):** Primary accent (eyebrows, icons, active nav underline, focus rings, editorial emphasis).
- **Pure White (`#FFFFFF`):** High-contrast editorial surfaces (white primary CTA buttons, Business Card, FAQ accordion pills, form inputs) and primary ink on dark surfaces (`#CFD9E4` / `#AEBDCD` / `#D5DEE8` for muted body copy).
- **Continuous Vertical Gradient Ground:** Smoothly transitions from `#12182B` at the top through a steel-blue mid-page luminance band (`#3E5679` / `#56769E`) and returns to `#12182B` toward the footer.
- **Constraint:** Crimson (`#BA3D47` / `#8A3D47`) from the older brand book is **deliberately excluded**.

### 2.2 Typography
- **Display Serif:** `Cormorant Garamond` (weights 400, 500, 600 + 400 italic) — headings, firm wordmark styling, pull quotes, card titles.
- **Body & UI Sans:** `Jost` (weights 400, 500) — body copy, eyebrows, navigation, form controls, tables, metadata.
- *(Local `.woff2` font files are already present in the root `assets/fonts/` folder and can be migrated into `final site`.)*

### 2.3 Uploaded Assets in `final site/assets/`
| Asset File(s) | Visual Content | Intended Placement |
| :--- | :--- | :--- |
| `primary euclidean capital logo.png`, `euclidean capital logo .png`, `logo.png` | Full **EUCLIDEAN CAPITAL** wordmark (with stylised `Ξ` and `▲` geometric A) | Navbar wordmark, Footer / Brand lockup (need transparent PNG/SVG or background-matched treatment; see Questions) |
| `euclidean capital submark logo blue bg.png`, `euclidean capital submark logo white bg.png`, `euclidean capital gradient bg submark logo .png` | **EC** monogram submark on slate blue, light, and gradient grounds | Contact page business card badge, favicon/app icon, editorial dividers |
| `background.png`, `background_2.png` | Linked chrome/glass spheres network study (connected markets) | Home page Hero full-bleed background |
| `Dark_globe_rotating_in_space_29a9da04_1080p-ezgif-split/ezgif-frame-001.jpg` … `ezgif-frame-050.jpg` (50 frames) | 1080p dark Earth at night rotating in space with city lights & coordinate grid | **Home page ONLY** — Scrollytelling canvas/frame-scrubbed sequence in the *"Euclidean Perspectives · Geoeconomic Commentary"* band |
| `leather-portfolio.png`, `Leather_binder_on_granite_table_708dd92c_2K.jpg`, `Rectangle_5_99252a84.png` | Navy leather portfolio embossed with silver **EC** monogram on granite | About page — *"Our Analytical Convergence"* full-bleed band |
| `cufflink-ec.png`, `Cufflink_on_suit_sleeve_d6a12a67_2K.jpg`, `buttons euclidean capital.png` | Engraved silver **EC** cufflink on white French cuff & dark navy suit sleeve | Available brand photography (currently unassigned in the HTML files — see Questions) |
| `team-sibo-khumalo.png` | Portrait of Sibo Khumalo (warm grey backdrop) | About page — Team card #1 |
| `Rectangle_7_dfb3c7bf.png` | Portrait of Langa Malimela (white backdrop) | About page — Team card #2, Insights featured author avatar, Research report author avatar |
| `team-bryan-shuping.png` | Portrait of Bryan Shuping (white backdrop) | About page — Team card #3 |

---

## 3. Website Architecture & Page-by-Page Content Map

The current prototype spans **5 primary navigation pages** plus **1 detailed report template** (`research.html`) that directly matches **Desktop - 4** in Figma:

### Page 1: Home (`index.html` ↔ Figma `Desktop - 1`)
1. **Navigation Bar:** Fixed/sticky dark navy bar with Euclidean Capital logo left, 5 nav links right (`Home`, `About` / `About Us`, `Investment Strategies` / `Investment Approach`, `Insights` / `Weekly Insights`, `Contact` / `Contact & Disclosures`), responsive mobile drawer.
2. **Hero Section (`100svh`):** Full-bleed `background.png` / `background_2.png` network spheres photograph with centered display statement (*"Dispassionate, style-agnostic active investment management can deliver consistent **alpha** if and only if the appropriate research is conducted and executed efficiently, across various time horizons."*) and two CTAs:
   - Primary (`#12182B` dark button with arrow): `Our investment approach` → `/approach`
   - Secondary (`#FFFFFF` white button): `Read weekly insights` → `/insights`
3. **The Symbiotic Fiduciary Framework:** Centered heading + 120px hairline rule, followed by a **4-column card grid**:
   - `Research-Driven Alpha`
   - `Style-Agnostic Execution`
   - `Dual-Arena Coverage`
   - `Executive Pedigree`
4. **Our Strategies:** Left-aligned heading + rule, followed by a **2-column detailed card grid**:
   - `Public Securities Strategy` (3 bullet items + `Request strategy pack` CTA)
   - `Unlisted Capital & Direct Real Assets` (3 bullet items + `Inquire re co-investments` CTA)
5. **Euclidean Perspectives · Geoeconomic Commentary (Scrollytelling Globe + Briefings):**
   - **Scrollytelling Globe Stage:** Uses the 50 JPG frames (`ezgif-frame-001.jpg` to `ezgif-frame-050.jpg`) rendered smoothly on an HTML5 `<canvas>` (or preloaded image sequence) driven by **GSAP ScrollTrigger** as the user scrolls through the section.
   - **Commentary Header Overlay + View All Link:** `"Euclidean Perspectives • Geoeconomic Commentary"` and `"View All Insights →"` link (present in Figma `Desktop - 1`, missing in `index.html`).
   - **3 Featured Briefing Cards:**
     1. *Geoeconomics* (20 Oct 2026) — *"Global Trade Fragmentation and South African Equity Valuations"* (Langa Malimela · 3 min read)
     2. *Sub-Saharan Africa* (12 Oct 2026) — *"Sovereign Debt Restructuring Dynamics in Frontier Markets"* (Langa Malimela · 4 min read)
     3. *Listed Equities* (5 Oct 2026) — *"Style-Agnostic Execution in High Return Dispersion"* (Sibo Khumalo · 3 min read)
6. **Institutional Pedigree (`Institutional Track Record Built at Global Leaders`):**
   - Split header: Eyebrow (`Institutional heritage · global standards`), H2, and lede on the left; `Meet the leadership team` white CTA button on the right.
   - 4-column lineage strip: `S&P Global` (Market Intelligence), `Bloomberg` (Economics Research), `Coronation` (Fund Managers), `Steyn Capital` (Hedge Fund Division).
7. **Global Footer:** Firm name & Sandton address, Direct contact lines (`+27 64 686 6741`, `+27 71 443 5132`), Email (`contact@euclideancapital.co.za`), 6 regulatory anchor links (`#fsca`, `#fais`, `#popia`, `#paia`, `#coi`, `#complaints`), copyright (`© 2026 Euclidean Capital (Pty) Ltd. All rights reserved.`), and `Developed by YaYa Developments`.

### Page 2: About (`about.html` ↔ Figma `Desktop - 2`)
1. **Firm Foundation & Dictionary Card (2-Column Split):**
   - Left: Eyebrow (`Institutional foundation`), H2 (`About Euclidean Capital`), two foundational paragraphs (established 2023, black-owned South African asset manager, free from consensus committees).
   - Right: Framed **Dictionary Definition Card** (`euclidean capital`, `/juːˈklɪi.dən ˈkæp.ɪ.təl/ · noun`, `Finance · Active asset management`, Euclid quote, footer rule `Structured thinking · Active management · Enduring value`).
2. **Our Analytical Convergence (Full-Bleed Band):**
   - Background: Embossed `EC` leather portfolio (`leather-portfolio.png` / `Leather_binder_on_granite_table_708dd92c_2K.jpg`).
   - Foreground: Eyebrow + H2 (`Two disciplines, one method`) and two uppercase thesis paragraphs covering R200bn+ mandate execution and Sub-Saharan sovereign risk integration.
3. **Our Team (3-Column Portrait Grid):**
   - Heading (`The partners behind the desk`) + brand tagline (`"Structured thinking. Active management. Enduring value."` — replacing Figma's placeholder Lorem Ipsum).
   - Three 4:5 portrait cards: **Sibo Khumalo** (`CEO & CIO`), **Langa Malimela** (`CRO & Executive Director`), **Bryan Shuping** (`Executive Chairman`).

### Page 3: Investment Strategies / Approach (`approach.html` ↔ Figma `Desktop - 6`)
1. **Multi-Horizon Premise Header:** Eyebrow (`Investment approach`), H1 (`Structured Thinking Across Multi-Horizon Mandates`), lede explaining Tactical, Fundamental, and Structural horizons.
2. *(Note on Globe Removal)*: In `approach.html`, there is currently a `band--film` globe video section that is **absent in Figma `Desktop - 6`**. Per your instruction (*"this should be used only on the home page at the section that displays a global"*), this globe video band will **not** appear on the Investment Approach page.
3. **Dual Arenas of Institutional Deployment (2-Column Comparison):**
   - Left (`Listed Securities & Public Equities`): Summary + 2x2 capability matrix (`Systematic risk parity`, `Tactical alpha`, `Macroeconomic bottom-up`, `Concentrated beta`) + process tags + `Request strategy details →` CTA.
   - Right (`Private Companies & Unlisted Capital`): Summary + 2x2 capability matrix (`Structured private equity`, `Inflation-protected real assets`, `B-BBEE value realisation`, `Direct board governance`) + process tags + `Request private market analysis →` CTA.

### Page 4: Insights (`insights.html` ↔ Figma `Desktop - 3`)
1. **Desk Header:** Centered H1 (`Institutional Research & Market Intelligence`) + lede.
2. **Featured Briefing Spotlight:** Eyebrow (`Institutional research · Markets analysis · Geopolitics`), H2 (`Global Trade Fragmentation, US Tariff Shifts, and SA Equity Valuations`), lede, Langa Malimela author strip (`20 Oct 2026 · 4 min read`), divider rule, and `View all insights →` / `Read briefing →` action.
3. **Insights Archive Grid (3x2 = 6 Cards):**
   - `Critical Minerals and Geopolitical Realignment` (Geopolitics · 28 Sep 2026)
   - `Forensic Balance Sheet Scrutiny in Inflationary Environments` (Listed Equities · 14 Sep 2026)
   - `Currency Volatility and Cross-Border Capital Flows` (Sub-Saharan Africa · 2 Sep 2026)
   - `Active Capital in Mid-Market South African Enterprises` (Private Markets · 20 Sep 2026)
   - `Sovereign Debt Restructuring Across African Markets` (Geopolitics · 5 Sep 2026)
   - `Style-Agnostic Execution During High Market Dispersion` (Listed Equities · 22 Aug 2026)

### Page 4b: Research Report Detail (`research.html` ↔ Figma `Desktop - 4`)
- Framed institutional report layout (`max-width` bordered paper panel):
  - Top research strip + `24 pages` eyebrow + tags (`Geopolitical outlook`, `October 2026`)
  - Report H1 + Langa Malimela author bar
  - Section I prose + left-bordered italic pull quote
  - Section II (`Key refined institutional takeaways` `01`–`03`)
  - **Table 1.1:** Comparative sensitivity metrics (JSE sectoral dispersion: `Sub-sector asset class`, `Tariff beta`, `FX pass-through`, `FCF yield`, `Value`)
  - Research Desk inquiry bar (`research@euclideancapital.co.za · Ref #EC-2026-881` + `Request access`)
  - Mandatory statutory FAIS regulatory notice box.

### Page 5: Contact & Disclosures (`contact.html` ↔ Figma `Desktop - 5`)
1. **Inquiry Gateway (2-Column Split):**
   - Left: H1 (`Initiate an investment dialogue`), lede, and the **white Business Card (`.bizcard`)** displaying `Euclidean Capital`, `EC` submark badge, Registered head office, Direct contact lines, and Email.
   - Right: Rounded dark navy **Investor Inquiry Form** (`Your name`, `Institutional type` select, `Firm / organisation`, `Email address`, `Investment category` select, `Direct telephone`, `Areas of interest` textarea, POPIA Act 4 of 2013 consent checkbox, validation error states, and full-width white submit CTA).
2. **Frequently Asked Questions / Regulatory Disclosures:**
   - Centered heading + rule, followed by **6 white pill-shaped accordion rows** (`01` FSCA, `02` FAIS, `03` POPIA, `04` PAIA Section 51, `05` COI Policy, `06` Complaints & TCF / FAIS Ombud).

---

## 4. Spacing & Structural Bugs Identified in the Current HTML/CSS

1. **Forced `100svh` Sections (`system.css` lines 221–225):** Every `main > section` is locked to `height: calc(var(--h, 1) * 100svh)` with `120px` top and `72px` bottom padding. Short sections (`approach.html` premise, `insights.html` desk intro, `contact.html` FAQ) get huge empty dead bands, while dense sections risk vertical overflow or awkward gaps.
2. **Forced `100svh` Footer (`brand.css` line 302):** `.footer { min-height: 100svh; }` stretches the footer across an entire screen height, separating the contact columns from the regulatory links by hundreds of pixels of empty `#12182B` space.
3. **Broken Home Globe + Briefings Pairing (`index.html`):** In Figma `Desktop - 1`, the globe visual, `"Euclidean Perspectives • Geoeconomic Commentary"`, `"View All Insights"`, and the 3 briefing cards flow together as one unified editorial block. The HTML splits them into two separate full-viewport sections, pushing the cards far away from the globe and omitting the `"View All Insights"` link.
4. **Mobile `200lvh` Section Inflation (`brand.css` lines 787–791):** Sections with `style="--hm: 2"` force `min-height: 200lvh` on mobile viewports, creating oversized blank gaps between card stacks.
5. **Conflicting Heading Alignment & Button/Radius Rules:** `system.css` overrides `.section-head--center` to `text-align: left`, fighting `brand.css`. Corner radii vary unpredictably (`2px`, `3px`, `4px`, `6px`, `10px`, `22px`, `999px`) without a clean Tailwind design token scale.
6. **Non-Functional / Incomplete Interactions:**
   - `contact.html` FAQ pills (`#fsca` through `#complaints`) have chevron icons and anchor IDs linked from every footer, **but contain no expandable answer content**.
   - `insights.html` `"Read briefing"` links loop back to `insights.html` instead of opening `research.html` / a report detail route.
   - `research.html` highlights `Investment Strategies` as active in the navbar instead of `Insights`, and contains placeholder prose (`"South America stands in sharp relief... purpurious reality"` and repeated `"Uncorrelated"` values in Table 1.1).
   - `contact.html` form uses `action="mailto:..."` with no backend or async submission feedback handler wired to a real endpoint.

---

## 5. Planned Step-by-Step Build Roadmap (Inside `final site/`)

Once you confirm the details below, execution will follow this sequence inside `c:\Users\kwena\Downloads\euclidean capital\final site\`:

1. **Project Scaffolding & Asset Organization**
   - Initialize a Vite + React (TypeScript or JavaScript — awaiting preference) project inside `final site/` (keeping `final site/assets/` intact and organizing web-optimized imports/public assets).
   - Install **Tailwind CSS**, **GSAP** (`gsap` + `ScrollTrigger`), **React Router** (`react-router-dom`), and **Lucide React** (or crisp custom SVGs matching the existing line icons).
   - Configure Tailwind theme tokens for Euclidean Capital's exact palette (`#12182B`, `#222C41`, `#476B87`, `#749DCB`, `#FFFFFF`), continuous multi-stop background gradient, typography (`Cormorant Garamond` + `Jost` loaded locally), and consistent spacing/radius rules.

2. **Core Layout, Navigation & Design System Components**
   - Build persistent `Navbar` (active route indicator, mobile menu drawer, accessible skip link, crisp logo placement) and compact, well-proportioned `Footer` (fixing the `100svh` spacing bug).
   - Build reusable primitives: `SectionHeader` (with centered/left hairline rules), `Button` (dark primary with animated stem arrow + white light variant), `FiduciaryCard`, `BriefingCard`, and smooth route transitions + scroll-to-top/hash handling (e.g., `/contact#fsca`).

3. **Home Page & GSAP Scrollytelling Globe Sequence**
   - Assemble the Hero (`background.png` / `background_2.png`) with GSAP entrance choreography and subtle word-highlight emphasis on **alpha**.
   - Build the 4-card *Symbiotic Fiduciary Framework* and 2-column *Our Strategies* sections with natural content-driven spacing (no `100svh` dead air) and staggered GSAP scroll reveals.
   - Implement the **Home-only Scrollytelling Globe Section** (`Euclidean Perspectives · Geoeconomic Commentary`):
     - Preload all 50 frames (`ezgif-frame-001.jpg` to `ezgif-frame-050.jpg`) into an offscreen/cached array and draw to a high-DPI responsive `<canvas>`.
     - Bind frame progression (`0` → `49`) to `GSAP ScrollTrigger` scrub so the Earth rotates smoothly with scroll, pinned/staged cleanly above the `"Euclidean Perspectives • Geoeconomic Commentary"` header, `"View All Insights →"` link, and the 3 briefing cards.
     - Respect `prefers-reduced-motion` (resting gracefully on frame 1 or static poster).
   - Build the *Institutional Pedigree* section (`S&P Global`, `Bloomberg`, `Coronation`, `Steyn Capital`).

4. **Remaining Pages (`About`, `Investment Strategies`, `Insights`, `Research Report`, `Contact & Disclosures`)**
   - **About (`/about`):** 2-column Foundation + Dictionary Card, full-bleed embossed leather *Analytical Convergence* band with subtle parallax/word-highlight, and 3-column *Partners* grid with harmonized portrait framing.
   - **Investment Strategies (`/approach`):** Clean multi-horizon intro + 2-column *Dual Arenas* comparison matching Figma `Desktop - 6` (without the globe video).
   - **Insights (`/insights`) & Research Report (`/insights/:slug` or `/research`):** Desk header, Featured Briefing spotlight, 6-card archive grid linking directly to the full institutional report layout (fixing the `research.html` typos/table labels and active nav state).
   - **Contact & Disclosures (`/contact`):** Split Inquiry Gateway (white Business Card with `EC` submark + dark rounded Investor Inquiry form with full validation & POPIA consent) and interactive **6-item FAQ / Regulatory Disclosure Accordion** supporting deep-links (`#fsca`, `#fais`, `#popia`, `#paia`, `#coi`, `#complaints`).

5. **QA, Responsive Verification & Performance Optimization**
   - Verify desktop (`1440px`), laptop (`1024px`), tablet (`768px`), and mobile (`390px`) layouts—eliminating all overflow, overlap, and forced-viewport spacing errors.
   - Verify canvas globe frame preloading, smooth 60fps GSAP scroll scrubbing, keyboard/ARIA accessibility, and production build (`npm run build`).

---

## 6. Questions & Clarifications Needed Before Coding

1. **Navigation Labels & Logo Placement:**
   - The HTML files use `Home | About | Investment Strategies | Insights | Contact` with the logo on the left, while Figma (`Desktop - 1`–`6`) uses `Home | About Us | Investment Approach | Weekly Insights | Contact & Disclosures`. Which exact navigation wording do you want, and which uploaded logo file (`primary euclidean capital logo.png`, `euclidean capital logo .png`, or a transparent cutout of it) should sit in the header? i want the transparent cut out of the primary logo in the navbar
2. **Logo Backgrounds:**
   - The uploaded logo files (`primary euclidean capital logo.png`, `euclidean capital logo .png`, `logo.png`) have solid dark/black backgrounds. Should we create/extract a transparent PNG/SVG version of the **EUCLIDEAN CAPITAL** wordmark so it blends seamlessly onto `#12182B` and gradient surfaces without a visible rectangle?yes you can try that,if i dont like how it looks, i will ask you to use one of the uploaded logo files
3. **Unassigned Cufflink Asset (`cufflink-ec.png` / `Cufflink_on_suit_sleeve_d6a12a67_2K.jpg`):**
   - Where would you like the silver **EC** cufflink photograph used? (For example: as a visual panel on the *Investment Strategies / Approach* page, on *About*, or on *Contact*?)i want it on the contact page rigt below the contact form section, it should behave like a banner 
4. **Research Report Route (`research.html` / Figma `Desktop - 4`):**
   - Should clicking `"Read briefing"` on Home and Insights open this full report view (e.g., `/insights/global-trade-fragmentation`), and do you have updated copy for the other 5 briefings or should only the featured report have full body content for now? Also, please confirm if Table 1.1's final column should show ratings like `Overweight / Marketweight / Underweight` (as in Figma `Desktop - 4`) instead of `"Uncorrelated"`. the table is not required and the copty for that research brief/blog can be anything, i will update it with the actual tet later down the line, and yes,when a uesr clicks on read briefing, a new page should be opened and the URL should be changed to the clicked brief/blog with the design following that of the figma link design of page 4
5. **Contact Page FAQ Disclosure Copy:**
   - The 6 regulatory accordion pills on `contact.html` (`FSCA`, `FAIS`, `POPIA`, `PAIA`, `COI`, `Complaints/TCF`) currently have titles only—no body text. Should we draft standard South African Category II FSP / POPIA / PAIA placeholder disclosure text for you to review and replace with your official compliance copy, or do you have the exact legal text/FSP license number to provide? yes just a placeholder text for now, but make it look like an oficial FSCA
6. **Team Portraits & Langa's Title:**
   - Langa Malimela's title differs between `about.html` (`Chief Research Officer & Executive Director`) and Figma (`Co-Director & Head of Research`). Which title is official?cheif research officer is his only title
   - Also, `team-sibo-khumalo.png` has a grey studio background while Langa (`Rectangle_7_dfb3c7bf.png`) and Bryan (`team-bryan-shuping.png`) have white backgrounds—would you like consistent framing/background treatment across all three portraits? these images are placeholders the offial images will be shared later
7. **Globe Scrollytelling Behavior & Contact Form:**
   - For the Home page globe (`ezgif-frame-001` to `050`): should the section **pin** briefly while scrolling scrubs through all 50 frames before revealing the 3 briefing cards, or **scrub smoothly** as the user scrolls past without pinning?yes the section should pin briefly 
   - For the Contact form: should it submit to a specific backend/service (e.g., Formspree, EmailJS, custom API) or use client-side validation with a `mailto:` fallback for now? the form doesnt neeed to be functional yet, just create the design and structe 
   - Do you prefer **TypeScript** or **JavaScript** for the React + Vite project? i dont have any preference, just use whichever is earsier to use adn work with for our goals 
