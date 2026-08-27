Style Guide
1. Color System

The foundation is a deep forest-green monochromatic background, with warm orange as the primary action color and mint as the secondary system/status color.

Core palette
Token	Color	Usage
bg-0	#0F2622	Deepest background
bg-1	#1C3F39	Mid-background
bg-2	#345F57	Gradient highlight
orange	#E8632E	Primary CTA / emphasis
orange-soft	rgba(232,99,46,.16)	Orange backgrounds
yellow	#F4C430	Warning / secondary accent
mint	#8FD9AC	Success / AI / positive state
mint-soft	rgba(143,217,172,.14)	Mint backgrounds
navy	#232F6B	Logo / secondary brand
text	#F3F6F4	Primary text
muted	rgba(243,246,244,.66)	Secondary text
faint	rgba(243,246,244,.40)	Metadata / tertiary text
border	rgba(255,255,255,.14)	Borders

These values are explicitly defined in the source.

Color philosophy

Use approximately:

70%
→ dark green background

20%
→ translucent lighter panels

7%
→ orange

3%
→ mint/yellow secondary accents

The important principle is:

Color should communicate hierarchy, not decorate the interface.

Orange means action / importance.

Mint means success / AI / system status.

Yellow means attention / uncertainty.

2. Background

The background shouldn't be flat black.

Use a large, extremely subtle gradient:

background:
  linear-gradient(
    165deg,
    #0f2622 0%,
    #1c3f39 48%,
    #345f57 100%
  );

Then add huge blurred ambient light sources.

The original design uses blurred orange and yellow circles positioned outside the viewport, with slow animation.

Visual rule

The glow should be:

Huge
Blurry
Low opacity
Slowly moving
Mostly outside the visible composition

It should feel like atmospheric lighting, not a visible gradient effect.

3. Typography

The typography is one of the strongest parts of the design.

Display font

Sora

Used for:

H1
H2
H3
Numbers
Brand
Important headings
Body font

Inter

Used for:

Paragraphs
Navigation
Buttons
Card descriptions
General UI
Monospace

JetBrains Mono

Used for:

Labels
Eyebrows
Status
Numbers
Technical information
Agent logs
Metadata

The three-font system is explicitly established in the source.

Typography hierarchy
H1
Sora 800
4rem-ish
tight line-height
negative-ish tracking

H2
Sora 700
2–3rem

H3
Sora 700
~1rem

Body
Inter 400
~0.9–1.1rem
1.5–1.65 line-height

Technical label
JetBrains Mono
~0.65–0.8rem
uppercase
letter spacing

The typography should feel compact and confident, not airy and editorial.

4. Headings

Headings are large but not excessively huge.

The design uses:

font-weight: 700–800;
line-height: 1.05;
letter-spacing: -0.01em;

The hero is particularly strong:

Stop pusingin pajak, pakai Sajak.

with the key phrase highlighted in orange.

Rule

Use color to emphasize one concept inside a headline, rather than coloring the whole heading.

Good:

Build faster with AI agents

Bad:

BUILD FASTER WITH AI AGENTS

5. Eyebrow Labels

This is a major part of the visual identity.

Use tiny technical labels such as:

COMMON NIGHTMARE
KEY FEATURES
MARKET OPPORTUNITY
UNIQUE SELLING POINT

They use:

JetBrains Mono
uppercase
~11px
large letter spacing
orange
subtle tinted background
pill shape

The implementation uses approximately .72rem typography, .16em letter spacing, and a translucent orange background/border.

This creates a technical product-documentation feel.

6. Cards

Cards are soft glass panels, but restrained.

background: rgba(255,255,255,.055);
border: 1px solid rgba(255,255,255,.14);
border-radius: 18px;

The source uses this exact visual direction.

Important characteristics
16–20px radius
Thin white border
Very low-opacity surface
No aggressive shadow
Generous padding
Subtle hover movement

On hover:

translateY(-4px)
slightly brighter surface
orange-ish border

This gives the interface a feeling of physical depth without looking like floating glass everywhere.

7. Border Language

Borders should be barely visible.

Primary:

rgba(255,255,255,.14)

Never use:

#FFFFFF

for normal borders.

The border should become visible mostly because the surrounding surface is dark.

This is what gives the design its premium dark SaaS feeling.

8. Border Radius

Use a consistent radius system:

Pills:       999px
Buttons:     999px
Cards:       18px
Workspace:   20px
Icon boxes:  12px

The original implementation follows exactly this pattern.

9. Buttons

Buttons are pill-shaped and relatively compact.

Primary
Orange background
White text
Rounded pill
Subtle orange shadow
Arrow icon

Example:

Coba Gratis 1x Filing  →

The primary button uses orange plus a soft colored shadow and rises slightly on hover.

Secondary

Transparent:

transparent background
subtle border
white text

On hover:

mint border
mint text

This creates a nice hierarchy:

Orange = Do something

Ghost = Explore something

10. Icons

Use simple line icons, preferably Lucide-style.

Examples:

Upload
ScanEye
Bot
ShieldCheck
Radar
Clock
FileStack
ArrowRight
Check

The source imports Lucide icons throughout the interface.

Icon styling

Don't use giant illustrations.

Instead:

40–44px container
12px radius
tinted background
18–20px line icon

For example:

┌────────────┐
│     ◉      │
│   icon     │
└────────────┘

This keeps the design product-oriented rather than marketing-illustration-oriented.

11. Signature AI Element

The most distinctive visual component is the fake live agent workspace.

This is much more interesting than simply putting an AI illustration on the hero.

It looks like a small developer/productivity application:

┌──────────────────────────────────────────┐
│ ● ● ●  sajak — live automation workspace │
├──────────────┬───────────────────────────┤
│ 01 Upload    │ › bukti_potong.pdf diterima│
│ 02 Extract   │ › membaca field NPWP       │
│ 03 CoreTax   │ › validasi data: cocok     │
│ 04 Selesai   │ › status: siap submit      │
├──────────────┴───────────────────────────┤
│ ✦ Ditenagai agentic AI     Hemat 2–4 jam │
└──────────────────────────────────────────┘

This comes directly from the AgentWorkspace component and its terminal-like log presentation.

Why it works

It communicates:

The AI is actually doing something.

Instead of:

“AI-powered tax assistant ✨”

That distinction makes the product feel more tangible and technically credible.

12. Motion

Motion should be subtle, slow, and purposeful.

Page entrance

Elements:

opacity: 0 → 1
translateY(28px) → 0
duration: ~700ms

with staggered delays.

Hover

Cards:

translateY(-4px)

Buttons:

translateY(-2px)
Ambient background

Very slow:

22–26 seconds
AI console

Use:

sequential log appearance
blinking cursor
active step
completed steps

The motion should make the interface feel alive, not animated for the sake of animation.

13. Navigation

The navbar is extremely clean.

[LOGO SAJAK]      Masalah  Cara Kerja  Fitur  Perbandingan  Harga  Pasar

Initially:

transparent

After scrolling:

rgba(15,38,34,.78)
backdrop-filter: blur(14px)
thin border

The source implements this scroll-dependent transition.

Rule

Don't make the navbar look like a separate giant box.

It should feel like it belongs to the page background.

14. Layout

The overall layout is structured and grid-driven.

Typical section:

       small eyebrow
       
       BIG HEADLINE
       Supporting text


       ┌────────┐ ┌────────┐ ┌────────┐
       │        │ │        │ │        │
       │ CARD   │ │ CARD   │ │ CARD   │
       │        │ │        │ │        │
       └────────┘ └────────┘ └────────┘

The design favors:

3-column cards
4-column process steps
4-column pricing
2-column hero
generous horizontal margins

The base section spacing is around 7rem, with responsive horizontal padding.

15. Data Visualization

Charts should not look like traditional corporate dashboards.

The TAM/SAM/SOM visualization uses circles with:

thin borders
dark translucent surfaces
subtle radial orange lighting
monospace labels
large Sora numbers

This gives financial/business information a more product-design-oriented presentation.

16. Tables

Tables should feel like dark product UI, not Excel.

Characteristics:

dark translucent background
thin horizontal borders
muted labels
centered status indicators
one highlighted product column

The Sajak column is orange-highlighted, while checkmarks are mint, unavailable states are muted, and uncertain states are yellow.

17. Spacing System

Use an approximately 4px-based spacing scale:

4px
8px
12px
16px
20px
24px
32px
48px
64px
96px
112px

For example:

Card padding:       28–30px
Card gap:           16–22px
Section spacing:    ~112px
Hero gap:           ~56px
Button padding:     14px 24px

The key is large section-level whitespace + compact component-level spacing.

18. Responsive Behavior

Desktop:

Hero:       2 columns
Cards:      3 columns
Steps:      4 columns
Pricing:    4 columns

Tablet:

Hero:       1 column
Steps:      2 columns
Pricing:    2 columns

Mobile:

Everything → 1 column

The original CSS explicitly collapses the hero at 980px, cards at 900px, steps at 980px/620px, and pricing at 1080px/620px.

19. Design Principles

If you want to recreate this style for another product, these are the rules I'd preserve above everything else:

01 — Dark atmospheric foundation

Never pure black. Use a colored dark background.

02 — One dominant accent

Choose one strong brand color for actions and emphasis.

03 — Secondary semantic color

Use another accent specifically for states such as success, AI activity, or confirmation.

04 — Translucent surfaces

Cards should subtly separate from the background rather than becoming opaque rectangles.

05 — Technical typography

Pair a geometric display font with a highly readable body font and monospace metadata.

06 — Minimal illustrations

Prefer interfaces, diagrams, logs, data, and product mockups over generic 3D AI artwork.

07 — Micro-interactions

Everything can move slightly, but nothing should scream for attention.

08 — Strong hierarchy

The user should immediately understand:

What is this?
        ↓
Why should I care?
        ↓
How does it work?
        ↓
Why is it better?
        ↓
How much does it cost?
        ↓
What is the opportunity?
09 — Product credibility

Show the system actually working rather than merely claiming that it uses AI.

10 — Controlled visual complexity

The page can feel sophisticated without containing many visual elements.

Reusable Design Prompt

If you want to reproduce this aesthetic in another frontend/design generator, the condensed style direction would be:

Design a premium dark-mode SaaS landing page with a sophisticated AI/fintech aesthetic. Use a deep forest-green atmospheric gradient background rather than pure black, with subtle oversized blurred orange and yellow ambient glows. Use Sora for headings and brand typography, Inter for body/UI text, and JetBrains Mono for technical labels, metadata, system states, and agent logs. Use warm orange as the primary action/accent color and soft mint green as the secondary success/AI-state color. Build the interface from translucent dark panels with extremely subtle white borders, 18–20px rounded corners, restrained shadows, and generous spacing. Use pill-shaped CTAs, compact monospace eyebrow labels, simple Lucide-style line icons inside tinted rounded-square containers, and strong editorial typography with tight line heights. Avoid generic AI illustrations, excessive gradients, excessive glassmorphism, neon cyberpunk styling, and huge decorative elements. Instead, communicate the product through realistic UI mockups, live agent consoles, process flows, comparison tables, pricing cards, and data visualizations. Add subtle scroll-reveal animations, small hover translations, slow ambient background movement, and blinking terminal-style cursors. The overall feeling should be technically sophisticated, trustworthy, premium, warm, and product-focused — somewhere between Linear, modern fintech, and an AI developer tool.