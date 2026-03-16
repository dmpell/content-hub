# Signals Content Hub PRD - Content

## Document status
Draft v1 for first-pass standalone launch on Vercel.

## Summary
The Signals content hub should serve as the public acquisition and authority layer for Signals. It should showcase proprietary data on private AI and software companies, create recurring reasons to return, rank for high-intent topics over time, and drive readers into the Signals product.

This is **not** just a blog. It is a **content and research hub** built around a small set of repeatable content formats:
- flagship indices
- weekly breakouts
- deep-dive analysis posts
- category and company-level pages over time

## Goals

### Primary goal
Generate awareness and demand for Signals by publicly showcasing proprietary, credible, and differentiated data on private AI and software companies.

### Secondary goals
- Establish Signals as an authoritative source on private AI/software performance
- Create repeat traffic through recurring franchises
- Provide an editorial wrapper around proprietary charts and rankings
- Drive users from free surfaces into the Signals product
- Create a foundation that can later be integrated into yipitdata.com

## Non-goals for v1
- Full CMS-scale publishing across thousands of company pages
- Full paywall or ecommerce motion
- Highly customized per-user experiences
- Complex multi-product cross-sell architecture

## Audiences
Primary audiences:
- Investors
- Operators and strategy teams
- Analysts and researchers
- Tech/media people tracking AI and software markets

What they want:
- A quick, credible view into what is happening in private software and AI
- A way to identify winners, losers, and changing market structure
- Data-backed takes, not vague thought leadership
- Enough free insight to trust Signals and want more

## Positioning
Signals should position itself as:
> The research and data hub that shows how private AI and software companies are actually performing.

The content should consistently reinforce these ideas:
- real spend data
- private company visibility
- operational rather than anecdotal intelligence
- earlier signals than headcount, fundraising, or self-reported narratives

## Content architecture

### v1 hub structure
The standalone Vercel hub should launch with five top-level content zones.

#### 1. Home
The main editorial and discovery surface.

Purpose:
- explain what Signals is
- feature the flagship index
- surface latest and best content
- create immediate proof of differentiated data

Required sections:
- Hero with positioning statement
- Featured flagship index module
- Latest weekly breakouts
- Featured deep dive / category analysis
- “What we track” / methodology proof block
- CTA into Signals

#### 2. Indices
A landing page for recurring index products.

Purpose:
- establish repeatable, ownable data franchises
- create bookmarked destinations
- make Signals feel systematic, not one-off

#### 3. Weekly Breakouts
The primary recurring franchise at launch.

Purpose:
- give the hub a regular publishing rhythm
- showcase breadth of coverage
- highlight breakout companies and categories

#### 4. Analysis
Longer-form editorial and research posts.

Purpose:
- turn data into market narratives
- answer timely questions
- create more shareable and citeable thought leadership

#### 5. Methodology / About the Data
Purpose:
- explain why the data is credible
- clarify what Signals measures and what it does not
- build trust without overwhelming readers

## Proposed information architecture

### Top navigation
- Home
- Indices
- Weekly Breakouts
- Analysis
- Methodology
- Try Signals (CTA)

### Optional secondary navigation later
- AI Software
- Developer Tools
- GTM
- Customer Support
- Infrastructure
- Enterprise vs Mid-Market

## Home page PRD

### Purpose
The home page should immediately communicate:
1. what Signals knows
2. why that is valuable
3. what is new right now
4. how a reader can go deeper

### Required modules
#### Hero
- Headline: clear market-facing value proposition
- Short explainer on proprietary data and private company visibility
- One featured CTA
- One featured chart, stat, or index preview

#### Featured flagship index
- Summary of the lead index
- 1-2 key charts or KPI callouts
- “What changed” bullets
- Link to full index page

#### Latest from Weekly Breakouts
- 3-5 latest items
- Each card should show company/category, one key takeaway, and why notable

#### Featured analysis
- One or two deeper editorial pieces
- Promote timely, thesis-driven content

#### Why trust Signals
- proof points on data source, panel breadth, cadence, and coverage
- short methodology teaser linking to full page

#### CTA section
- “Explore more in Signals”
- optional secondary CTA for newsletter sign-up or alerts if added later

## Indices strategy

## Recommendation
Launch with **one flagship index in v1**, with the structure designed to support additional indices quickly after.

Reasoning:
- one strong, polished index is more credible than several underdeveloped ones
- the team already has momentum around the AI Spend Index concept
- it gives the hub a signature object without overextending the first launch

## v1 flagship index
### AI Spend Index
Positioning:
A recurring index that tracks spend trends across leading AI software companies, segmented at minimum by B2B and B2C where useful.

Purpose:
- create an ownable, recurring data franchise
- show Signals can measure market momentum systematically
- give users a reason to return monthly or biweekly

### Index page requirements
#### Hero
- title
- one-line significance statement
- cadence and last updated date
- methodology link
- segment toggle if needed

#### Headline metrics
- current index value
- biggest mover
- leading company or category
- YTD / MoM trend

#### What changed section
- 2-4 bullets summarizing the newest movements
- editorial interpretation of what the latest move means

#### Main chart
- index trend over time
- ability to switch segments where applicable

#### Rankings / movers
- table of companies included
- rank, company, category, index contribution or score, MoM, YTD, trend

#### Related analysis
- links to weekly breakouts or deep dives connected to names in the index

#### Methodology and caveats
- inclusion criteria
- weighting logic at a high level
- refresh cadence
- scope limitations

## Future indices (not required for day-one build, but design for extensibility)
If the initial index works, the most natural follow-ons are:

### 1. AI Spend Index
The flagship cross-company market index.

### 2. Category Momentum Index
Tracks momentum across categories like AI code review, workflow automation, voice AI, customer support AI, LLM infra, etc.

### 3. Enterprise AI Adoption Index
Tracks AI vendor adoption within enterprise accounts specifically.

### 4. Breakout Software Index
A rolling ranked view of breakout private software companies meeting minimum threshold criteria.

For v1, only the first should ship as a fully realized experience.

## Weekly Breakouts franchise

## Recommendation
Weekly Breakouts should be the main recurring editorial franchise at launch.

This is the best format for proving breadth, freshness, and repeat value.

### Positioning
A weekly roundup highlighting private AI and software companies showing notable momentum in Signals data.

### Why this franchise matters
- It creates a regular publishing cadence
- It turns breadth of coverage into a visible product advantage
- It allows quick iteration without requiring a massive reporting process each time
- It creates natural feedstock for social, email, and future homepage updates

### Weekly Breakouts template
Each edition should include:

#### 1. Intro / this week's theme
One paragraph that frames the update:
- what data refreshed
- what pattern the team is noticing
- what sectors or behaviors stood out

#### 2. Chart of the week
One featured visual or mini-analysis.
This should be the most insight-dense element in the piece.

#### 3. 3-5 breakout companies
For each company include:
- company name
- category label
- short descriptor
- why notable now
- 2-4 supporting bullets
- 1 chart or sparkline if available

#### 4. Optional “new on platform” callout
Useful when new company coverage has expanded.

#### 5. CTA into Signals
- explore the company in Signals
- see more companies and benchmarks

### Editorial standards for Weekly Breakouts
- Must include a clear reason each company is notable
- Must avoid looking like random company spotlights
- Must lead with trends, not just company descriptions
- Should use consistent structure week to week
- Should clearly distinguish signal from speculation

### Candidate recurring sub-angles within Weekly Breakouts
These can rotate to keep the franchise fresh:
- AI companies to watch
- category leaders and challengers
- newly accelerating breakouts
- enterprise entrants
- early signs of switching or displacement
- “hot companies” or notable momentum changes since last release

## Analysis / deep-dive franchise

## Purpose
Longer-form pieces should answer sharper market questions using Signals data.

These are less frequent than Weekly Breakouts, but more likely to earn shares, citations, and authority.

### Example formats
- Is AI replacing SaaS? Here's what the data shows
- Are companies leaving CodeRabbit for Greptile?
- What enterprise adoption really looks like in AI code review
- Which AI-native tools are breaking into the mid-market fastest?

### Template
- Clear thesis headline
- Brief setup / why this matters
- 2-4 sections analyzing the question
- charts with interpretation
- methodology notes
- CTA into Signals

### Publishing cadence
- 2-4 per month to start, depending on team bandwidth

## Supporting content franchises to design for now
These do not all need to launch on day one, but the system should anticipate them.

### 1. Chart of the Week
A shorter visual-first format that can live inside Weekly Breakouts at first and later stand on its own.

### 2. New on Signals
A short format for newly added companies, new categories, or expanded coverage.

### 3. Category Spotlights
A category-focused research page or article built around a cluster of companies.

### 4. Company Pages
Longer-term SEO and product-led acquisition surface for “[company] revenue / growth / customers” style intent. Not in scope for v1 build, but the hub architecture should not block it.

## Editorial voice and content rules

### Tone
- crisp
- analytical
- confident
- not hyped
- data-first

### Should feel like
- a smart research team interpreting real market behavior

### Should not feel like
- generic B2B content marketing
- startup hype commentary
- jargon-filled analyst reports with no clear takeaways

### Writing pattern
Each piece should answer three questions quickly:
1. What happened?
2. Why does it matter?
3. What does Signals uniquely see?

## Metadata and trust requirements
Every content object should have:
- title
- date
- author
- category or topic label
- methodology link or tooltip
- update cadence where relevant

Every index page should also show:
- last updated
- metric scope
- data source statement
- caveats

## Calls to action
The hub should always offer a next step, but CTAs should feel proportional to the level of reader intent.

### Primary CTA
Try or explore Signals

### Secondary CTA ideas
- see more companies in Signals
- unlock more history and benchmarks
- sign up for weekly updates
- view related analysis

### CTA rules
- one clear primary CTA per page
- avoid cluttering articles with too many competing asks
- let high-intent pages be more product-forward than broader top-of-funnel pages

## Search and taxonomy

### v1 taxonomy recommendations
Use lightweight taxonomy from launch.

Suggested tags:
- AI Software
- Developer Tools
- Voice AI
- Workflow Automation
- Customer Support
- GTM
- Enterprise
- Mid-Market
- Market Structure
- Breakouts

### Search
If feasible, include basic on-site search in v1. If not, make taxonomy and filters do the work.

## Content operations for v1

### Publishing cadence recommendation
- Flagship index: monthly to start
- Weekly Breakouts: weekly
- Deep-dive analysis: biweekly or as available

### Homepage refresh cadence
- update weekly alongside breakouts
- refresh featured modules when a new index or major analysis drops

## Measurement and success criteria
The hub should be evaluated on both consumption and product impact.

### Content engagement metrics
- pageviews / sessions
- repeat visitation
- index page return rate
- article depth / completion proxies
- clicks from homepage to content and from content to deeper content

### Product funnel metrics
- CTA click-through to Signals
- trial / demo / signup conversion from hub traffic
- newsletter or update signup rate if implemented
- branded search lift over time

### Franchise health metrics
- Weekly Breakouts open/click performance if distributed by email
- recurring traffic to flagship index
- number of readers who visit more than one page in a session

## V1 launch recommendation

### Ship in first pass
- Hub home page
- One flagship index: AI Spend Index
- Weekly Breakouts landing page
- 3-6 seeded Weekly Breakouts pieces
- 2-3 seeded analysis pieces
- Methodology page
- Shared templates for index, article, and archive pages

### Prepare next
- second index or category momentum page
- “new on Signals” format
- early company page experiments

## Explicit recommendation on number of indices for v1
Build the content model to support multiple indices, but **launch with one flagship index only**.

Reason:
- the main recurring franchise already exists in Weekly Breakouts
- too many indices on first pass could dilute polish and make the hub feel unfocused
- one strong index plus one strong weekly franchise is the cleanest combination for an MVP

## Launch narrative
The standalone Vercel launch should be framed internally as:
> a fast, public-facing experiment to validate design, franchise fit, and user response before integration into the main YipitData site.

That means the first version should optimize for:
- clarity
- distinctiveness
- repeatability
- speed of iteration

Not for perfect completeness.
