# Signals Content Hub PRD - Design

## Document status
Draft v1 for first-pass standalone launch on Vercel.

## Summary
Signals should launch the content hub as a modern research publication, not a generic blog and not a product dashboard. The design should communicate three things at once:

1. **Authority** - proprietary data, rigorous methodology, and trustworthy framing.
2. **Insight** - clear interpretation of what changed and why it matters.
3. **Modernity** - contemporary web design, editorial polish, and product-grade information design.

The right design blend is:
- **a16z** for editorial confidence and premium presentation
- **Ramp Data / Economics Lab** for clean, productized data storytelling
- **Carta** for scalable content architecture and taxonomy
- **YipitData** for trust cues, color DNA, and data-backed credibility

## Product/design north star
> Build a research and content hub with the editorial confidence of a16z, the clarity of Ramp Data, and the navigability of Carta, expressed through a lighter, more modern version of YipitData's teal/blue visual system.

The site should feel like a **market observatory for private AI and software companies**.

## Design principles

### 1. Publication, not blog
The hub should feel closer to a research publication than a chronological blog roll.

Implications:
- Strong hero and featured modules
- Recurring franchises surfaced as first-class objects
- Topic/category pages and index pages
- Clear editorial hierarchy
- Visible methodology and update cadence

### 2. Data product, not dashboard
The hub should use charts, rankings, and filters, but it should not look like an internal analytics tool.

Implications:
- Every key chart needs narrative framing
- Data modules should feel curated, not dumped
- Avoid admin-panel UI patterns
- Use charts to support a point of view, not replace it

### 3. Insight over information density
The page should quickly answer:
- What changed?
- Why should I care?
- What does Signals uniquely know?
- Where can I go deeper?

Implications:
- Strong headlines and subheads
- Summary callouts near charts
- “What changed this week/month” modules
- Short editorial interpretation above or beside key exhibits

### 4. Brand continuity without visual constraint
Signals should clearly feel related to YipitData, but not locked into the exact look and feel of the current corporate site or internal decks.

Implications:
- Borrow brand palette and trust cues
- Modernize via layout, spacing, typography, and hierarchy
- Let Signals feel a bit more product-like and editorially premium

## Reference sites and what to borrow

### Primary references
#### a16z
Borrow:
- Editorial confidence
- Premium hero treatments
- Strong typographic hierarchy
- Modular feature blocks
- Publication feel

Do not borrow:
- Overly magazine-like layouts that bury data utility

#### Ramp Data / Economics Lab
Borrow:
- Clear KPI framing
- Minimal, crisp chart presentation
- Strong “this is the metric that matters” hierarchy
- Clean methodology and update signaling

Do not borrow:
- Over-reliance on dashboard-like flatness

#### Carta Blog / Data & Research structure
Borrow:
- Scalable taxonomy
- Clear topic architecture
- Durable navigation for multiple content types
- Resource-center organization

Do not borrow:
- Generic SaaS blog aesthetics

### Secondary references
#### PitchBook / CB Insights / Dealroom
Borrow:
- Research-center feel
- Structured discovery of data-backed themes
- Category and company-level navigation
- Credibility patterns that imply depth behind the free surface

## Visual direction

### Overall vibe
- **60%** Ramp Data
- **25%** a16z
- **15%** Carta

### Emotional goal
- Proprietary
- Trustworthy
- Contemporary
- Analytical
- Not cold

### Avoid
- Overly corporate deck styling
- Generic SaaS blog templates
- Consumer-media playfulness
- Dense enterprise UI chrome
- Heavy dark backgrounds across full page lengths

## Color system

### Goal
Use YipitData's teal/blue DNA as the anchor while making the hub feel lighter, cleaner, and more web-native than the current site or internal materials.

### Recommended palette behavior
#### Primary anchor
- Deep teal / dark blue-green as the key brand anchor
- Use primarily in hero areas, section labels, chart accents, and key CTAs

#### Base canvas
- White and off-white should dominate the overall experience
- Very light gray backgrounds can be used to separate editorial sections

#### Secondary tint
- Light blue / pale teal for tags, pills, filters, KPI chips, and chart fills

#### Accent
- Orange should be used sparingly for emphasis only:
  - one featured CTA
  - highlight states
  - selected annotations
  - occasional important callouts

### Ratio guidance
- **70%** white / light neutral
- **20%** teal / blue brand tones
- **10%** accent / highlight tones

### What to avoid
- Full-page dark teal backgrounds
- Too many saturated accents at once
- Every chart using the same strong teal fill without variation in weight or treatment

## Typography and hierarchy

### Tone
Typography should do a lot of the modernization work.

### Recommendations
- Strong, high-contrast headline system
- Clear editorial subheads
- Slightly more generous font sizing than the current corporate site
- Comfortable line length for longform pieces
- Compact data labels and metadata
- Distinct visual treatment for methodology and notes

### Hierarchy pattern
Each major page should have:
1. A page title
2. A one-sentence “why it matters now” framing statement
3. A concise metadata row (date, author, update cadence, methodology)
4. A headline insight or KPI
5. Supporting analysis and drill-downs

## Layout system

### Core layout principles
- Generous whitespace
- Consistent rhythm between editorial and data modules
- Card usage should be restrained and purposeful
- Sections should feel modular but not boxy
- Content should scan well on desktop before becoming more app-like on lower sections

### Recommended page rhythm
1. Hero / framing
2. Headline insight
3. Key chart or index module
4. Interpretation / key takeaways
5. Supporting evidence
6. Ranking / table / filters
7. Related analysis or next steps
8. CTA into Signals

## Component guidance

### Hero modules
Should include:
- Clear title
- One-line “why this matters” framing
- Last updated date or cadence
- Methodology link
- Optional featured chart or KPI

### KPI cards
Use only for the most important summary stats.

Rules:
- One KPI should clearly be the headline
- Avoid 3-4 equally weighted boxes with no focal point
- Use short labels and obvious comparisons (MoM, YTD, rank, category leader)

### Charts
Charts should feel deliberate and editorialized.

Rules:
- Prefer 1 strong chart over multiple mediocre charts above the fold
- Use annotation and labels to explain inflection points
- Provide a short takeaway beside or above the chart
- Make source and methodology accessible

### Tables / rankings
Tables are important but should live below the main insight, not replace it.

Rules:
- Use for drill-down and completeness
- Support sort/filter/search in v1 if feasible
- Add sparklines or trend indicators where useful
- Keep headers clean and readable

### Methodology blocks
These are essential trust builders.

Should communicate:
- data source
- panel scope
- update cadence
- caveats
- what is and is not included

Methodology should be present but visually quiet.

## Index-specific design guidance

### Positioning
The index should be a **flagship research object**, not the whole hub.

### Design goal
Blend:
- dashboard utility
- editorial framing
- research-publication credibility

### Current screenshot critique translated into requirements
The prototype has the right bones but needs:
- stronger hierarchy in the hero
- a “what changed” narrative band
- more distinctive section pacing
- a less flat, more premium presentation
- a signature element beyond chart + table

### Required modules for every flagship index page
1. **Hero**
   - Title
   - One-line significance statement
   - Last updated
   - Methodology link
   - Segment toggle if relevant

2. **Headline insight band**
   - 2-3 bullets on what changed
   - biggest mover
   - biggest decliner or notable reversal
   - short editorial takeaway

3. **Primary chart**
   - annotated line or bar chart
   - clear comparison window
   - concise chart subtitle

4. **Rankings / movers**
   - sortable table or curated rankings module
   - trend indicators

5. **Related analysis**
   - supporting articles
   - weekly breakouts
   - category pages

6. **Methodology / CTA footer**
   - how the metric is built
   - how often it refreshes
   - CTA into Signals

## Motion and interaction
Use restraint.

Recommended:
- subtle hover states
- tasteful chart transitions
- smooth filter/toggle changes
- light scroll reveals if used at all

Avoid:
- flashy animation
- parallax-heavy sections
- motion that undermines seriousness

## Responsive behavior
The standalone Vercel launch should prioritize desktop, but mobile and tablet should still feel intentional.

### Desktop
- Best for full research consumption
- Hero + chart + table flow should feel premium

### Mobile
- Collapse from editorial first, not from app shell first
- Turn large tables into cards or horizontally scrollable tables
- Keep methodology and CTA easy to reach

## Accessibility and readability
- Ensure high contrast for all primary text
- Avoid pale gray on white for essential content
- Chart labels must remain readable without hover
- Do not rely only on color for up/down indicators

## V1 design requirements

### Must-have
- Hero template for hub home
- Article template
- Flagship index template
- Category/archive page template
- Reusable KPI, chart, table, and CTA modules
- Light, modern visual system grounded in YipitData colors

### Nice-to-have
- More advanced annotations in charts
- Saved filters or personalization
- Animated transitions between index modes

## Explicit anti-goals
The first pass should **not** feel like:
- a CMS theme with YipitData colors applied
- an internal dashboard published publicly
- a corporate marketing microsite with no real data density
- a dark, heavy, deck-inspired experience

## Design review checklist
Before launch, design should be tested against these questions:

1. Does this feel like a publication worth revisiting, not a one-off blog post?
2. Is there a clear visual focal point on every major page?
3. Does the page tell me what changed before asking me to parse a chart?
4. Does the design feel related to YipitData without feeling stuck inside the current site?
5. Would an investor, operator, or analyst trust this within 10 seconds?
6. Does the index page feel like a flagship research product rather than a prototype dashboard?
