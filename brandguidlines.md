# Brand Guidelines: Personal Finance Dashboard

---

## Brand Identity

**App Name:** FinTrack (or replace with your chosen name)
**Tagline:** "Your money, clearly."
**Tone:** Professional, trustworthy, clean, modern, approachable
**Target User:** Young adults and professionals managing personal finances

---

## Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Primary Blue | `#3B82F6` | Buttons, links, active states, highlights |
| Primary Dark | `#1D4ED8` | Hover states on primary buttons |
| Primary Light | `#DBEAFE` | Backgrounds, badges, soft highlights |

### Semantic Colors
| Name | Hex | Usage |
|------|-----|-------|
| Success Green | `#10B981` | Income, positive change, completed status |
| Success Light | `#D1FAE5` | Success badge background |
| Danger Red | `#EF4444` | Expenses, negative change, failed status |
| Danger Light | `#FEE2E2` | Error badge background |
| Warning Orange | `#F59E0B` | Pending status, budget warnings (70–90%) |
| Warning Light | `#FEF3C7` | Warning badge background |

### Neutral Colors
| Name | Hex | Usage |
|------|-----|-------|
| Gray 50 | `#F9FAFB` | Page background (light mode) |
| Gray 100 | `#F3F4F6` | Card background, input background |
| Gray 200 | `#E5E7EB` | Borders, dividers |
| Gray 400 | `#9CA3AF` | Placeholder text, disabled states |
| Gray 600 | `#4B5563` | Secondary text |
| Gray 800 | `#1F2937` | Primary text (light mode) |
| Gray 900 | `#111827` | Headings (light mode) |

### Dark Mode Colors
| Name | Hex | Usage |
|------|-----|-------|
| Dark Background | `#0F172A` | Page background |
| Dark Surface | `#1E293B` | Card background |
| Dark Border | `#334155` | Borders, dividers |
| Dark Text Primary | `#F1F5F9` | Headings, primary text |
| Dark Text Secondary | `#94A3B8` | Secondary text, placeholders |

### Chart Colors (in order)
1. `#3B82F6` — Blue (Fixed income / Category 1)
2. `#10B981` — Green (Variable income / Category 2)
3. `#F59E0B` — Amber (Category 3)
4. `#EF4444` — Red (Category 4)
5. `#8B5CF6` — Purple (Category 5)
6. `#EC4899` — Pink (Category 6)
7. `#14B8A6` — Teal (Category 7)
8. `#F97316` — Orange (Others)

---

## Typography

### Font Family
- **Primary:** `Inter` (Google Fonts)
- **Fallback:** `system-ui, -apple-system, sans-serif`
- **Monospace (for IDs, card numbers):** `JetBrains Mono` or `font-mono`

### Type Scale
| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Display | 36px / 2.25rem | 700 Bold | 1.2 |
| H1 | 30px / 1.875rem | 700 Bold | 1.3 |
| H2 | 24px / 1.5rem | 600 SemiBold | 1.35 |
| H3 | 20px / 1.25rem | 600 SemiBold | 1.4 |
| H4 | 16px / 1rem | 600 SemiBold | 1.4 |
| Body Large | 16px / 1rem | 400 Regular | 1.6 |
| Body | 14px / 0.875rem | 400 Regular | 1.6 |
| Body Small | 12px / 0.75rem | 400 Regular | 1.5 |
| Caption | 11px / 0.6875rem | 400 Regular | 1.4 |
| Label | 12px / 0.75rem | 500 Medium | 1.4 |
| Monospace | 13px / 0.8125rem | 400 Regular | 1.5 |

### Usage Rules
- Use H1 only once per page (page title)
- KPI card values: Display size, Bold
- Table headers: Label style, uppercase, letter-spacing: 0.05em
- Status badges: Label style
- Error/hint text: Body Small, Danger Red or Gray 400

---

## Spacing System

Based on 4px base unit:

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Icon padding, tight gaps |
| sm | 8px | Inner card padding (small), gap between inline items |
| md | 16px | Standard padding, gap between form fields |
| lg | 24px | Section padding, card padding |
| xl | 32px | Page section spacing |
| 2xl | 48px | Large section gaps |
| 3xl | 64px | Hero sections |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| sm | 4px | Badges, tags, inputs |
| md | 8px | Buttons, small cards |
| lg | 12px | Cards, modals |
| xl | 16px | Large cards, panels |
| full | 9999px | Pills, avatars, toggles |

---

## Shadows

| Token | CSS Value | Usage |
|-------|-----------|-------|
| shadow-sm | `0 1px 2px rgba(0,0,0,0.05)` | Subtle card lift |
| shadow | `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)` | Default card |
| shadow-md | `0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)` | Elevated card, dropdown |
| shadow-lg | `0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)` | Modal, tooltip |
| shadow-xl | `0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)` | Full-screen overlays |

---

## UI Components

### Buttons

**Primary Button**
- Background: `#3B82F6`
- Text: White, 14px, SemiBold
- Padding: 10px 20px
- Border radius: 8px
- Hover: `#1D4ED8`
- Disabled: Gray 200 background, Gray 400 text
- Loading: spinner icon replaces text

**Secondary Button**
- Background: White / Dark Surface
- Border: 1.5px solid `#E5E7EB`
- Text: Gray 800, 14px, Medium
- Hover: Gray 50 background

**Danger Button**
- Background: `#EF4444`
- Use for: Delete, Remove actions only

**Ghost Button**
- No background, no border
- Text: Primary Blue
- Hover: Primary Light background

**Icon Button**
- 36px × 36px, border radius: full
- Hover: Gray 100 background

---

### Inputs & Form Fields

- Height: 40px
- Border: 1.5px solid `#E5E7EB`
- Border radius: 8px
- Background: White / Dark Surface
- Focus: 2px outline, Primary Blue (`#3B82F6`)
- Error: Border `#EF4444`, helper text in Danger Red below field
- Placeholder text: Gray 400
- Label: above input, 12px, Medium, Gray 600

**Dropdown / Select**
- Same styling as input
- Chevron icon on right
- Option list: shadow-md, border radius: 8px

**Date Picker**
- Inline calendar or popover
- Selected date: Primary Blue background, white text

---

### Cards

**Standard Card**
- Background: White (`#FFFFFF`) / Dark: `#1E293B`
- Border: 1px solid `#E5E7EB` / Dark: `#334155`
- Border radius: 12px
- Padding: 24px
- Shadow: shadow

**KPI Metric Card**
- Same as standard card
- Value: Display size, Bold
- Label: Body Small, Gray 600
- Change indicator: colored text with arrow icon (↑ green / ↓ red)
- Sparkline at bottom or right

**Chart Card**
- Padding: 24px
- Title: H3
- Subtitle / time period selector: right-aligned

---

### Badges / Status Tags

| Status | Background | Text Color |
|--------|-----------|------------|
| Completed | `#D1FAE5` | `#065F46` |
| Pending | `#FEF3C7` | `#92400E` |
| Failed | `#FEE2E2` | `#991B1B` |

- Font: 11px, Medium, uppercase
- Padding: 2px 8px
- Border radius: full (pill shape)

---

### Navigation

**Top Nav (Desktop)**
- Height: 64px
- Background: White / Dark `#1E293B`
- Bottom border: 1px `#E5E7EB`
- Active tab: Primary Blue underline, Blue text
- Inactive tab: Gray 600

**Bottom Nav (Mobile)**
- Height: 56px
- 5 icons max
- Active icon: Primary Blue
- Inactive: Gray 400
- Background: White / Dark `#1E293B`

**Sidebar (Tablet/Desktop)**
- Width: 240px (expanded), 64px (collapsed)
- Background: White / Dark `#1E293B`
- Active item: Primary Light background, Primary Blue text
- Hover: Gray 50 background
- Smooth transition: 200ms ease

---

### Tables

- Header: Gray 50 background, Gray 600 text, Label style
- Row height: 52px
- Row hover: Gray 50 / Dark `#334155`
- Row border: 1px solid `#F3F4F6` between rows
- Alternating rows: optional, subtle Gray 50

---

### Avatars

- Shape: circle
- Sizes: 24px (small), 32px (medium), 40px (default), 56px (large)
- Initials: White text, Background: deterministic color based on name
- Image: object-fit cover

---

### Progress Bars

- Height: 8px
- Border radius: full
- Track: Gray 200
- Fill color:
  - < 70%: `#10B981` (green)
  - 70–90%: `#F59E0B` (amber)
  - > 90%: `#EF4444` (red)
- Transition: smooth width animation on load (600ms ease)

---

### Modals

- Overlay: `rgba(0,0,0,0.5)` backdrop
- Modal panel: White / Dark Surface, border radius: 16px, shadow-xl
- Max width: 480px (forms), 640px (confirmation)
- Header: H3 title + close (×) icon top-right
- Footer: action buttons right-aligned (Cancel left, Primary right)
- Animation: fade + scale-in (200ms)

---

### Toast Notifications

- Position: top-right (desktop), top-center (mobile)
- Width: 320px
- Border radius: 8px
- Shadow: shadow-md
- Auto-dismiss: 4 seconds
- Types:
  - Success: green left border + check icon
  - Error: red left border + × icon
  - Warning: amber left border + ! icon
  - Info: blue left border + i icon

---

### Charts

**General Rules**
- Library: Recharts (recommended) or Chart.js
- Font: Inter, 12px for labels
- Grid lines: Gray 100 (`#F3F4F6`), subtle
- Tooltip: White card, shadow-md, border radius 8px, 14px text
- Animation: animate on mount (400ms ease)
- Responsive: always use ResponsiveContainer

**Bar Chart (Income)**
- Bar fill: Primary Blue (`#3B82F6`) for Fixed, Green (`#10B981`) for Variable
- Bar radius: [4, 4, 0, 0] (rounded top)
- Gap between bars: 20%

**Donut Chart (Budget)**
- Inner radius: 60%, outer radius: 85%
- Center label: total amount (H2, Bold)
- Center sublabel: "Total Budget" (Body Small, Gray 600)
- Sector colors: follow Chart Color sequence

**Line Chart (Analytics)**
- Stroke width: 2px
- Dot: 4px radius, filled
- Smooth curve: type="monotone"

**Sparkline (KPI Cards)**
- Height: 40px
- Stroke only, no fill
- Color: Primary Blue or Success Green depending on metric
- No axes, no grid, no tooltip

---

## Icons

- Library: **Lucide React** (preferred) or **Heroicons**
- Default size: 20px
- Stroke width: 1.5px
- Color: inherit from parent or Gray 600
- Use outlined style (not filled) for consistency

### Common Icons
| Element | Icon Name |
|---------|-----------|
| Dashboard | `LayoutDashboard` |
| Transactions | `ArrowLeftRight` |
| Wallet | `Wallet` |
| Budget | `PieChart` |
| Analytics | `TrendingUp` |
| AI Assistant | `Bot` |
| Reports | `FileText` |
| Settings | `Settings` |
| Notifications | `Bell` |
| Profile | `User` |
| Income | `ArrowDownLeft` |
| Expense | `ArrowUpRight` |
| Add | `Plus` |
| Edit | `Pencil` |
| Delete | `Trash2` |
| Search | `Search` |
| Filter | `Filter` |
| Export | `Download` |
| Dark Mode | `Moon` |
| Light Mode | `Sun` |
| Close | `X` |
| Chevron | `ChevronDown` |
| Card (Visa/MC) | use network logos as SVG |

---

## Animations & Transitions

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Page load | Fade in + slide up 8px | 300ms | ease-out |
| KPI number | Count up from 0 | 800ms | ease-out |
| Chart mount | Draw in / scale from 0 | 400ms | ease |
| Card hover | translateY(-2px) + shadow increase | 150ms | ease |
| Modal open | Scale 0.95→1 + fade | 200ms | ease-out |
| Modal close | Scale 1→0.95 + fade | 150ms | ease-in |
| Toast enter | Slide in from right | 300ms | ease-out |
| Toast exit | Slide out right + fade | 200ms | ease-in |
| Sidebar toggle | Width transition | 200ms | ease |
| Button click | Scale 0.97 | 100ms | ease |
| Progress bar | Width expand | 600ms | ease |
| Skeleton | Pulse shimmer | 1.5s | infinite |

---

## Writing Tone & Copy Guidelines

### Voice
- Clear, confident, friendly
- No jargon — explain financial terms simply
- Actionable — tell users what to do next

### Empty States
- Use friendly, encouraging language
- Example: "No transactions yet — add your first one!"
- Not: "No data found."

### Error Messages
- Be specific: "Invalid email address." not "Error."
- Suggest fix: "Check your password and try again."

### Success Messages
- Confirm the action: "Transaction added successfully."
- Keep brief: 1 sentence max

### Button Labels
- Use verb-first: "Add Transaction", "Save Changes", "Export Report"
- Not: "Transaction Add", "Submit"

### Number Formatting
- Currency: `₹1,23,456.00` (Indian format) or `$1,234.56`
- Percentages: `+12.5%` (always show sign)
- Large numbers: abbreviate above 1 lakh → `₹1.2L`, above 1 crore → `₹1.2Cr`

---

## Responsive Breakpoints

| Name | Width | Layout |
|------|-------|--------|
| Mobile | < 640px | Single column, bottom nav |
| Tablet | 640px – 1024px | 2-col grid, collapsible sidebar |
| Desktop | > 1024px | Full sidebar + multi-col grid |
| Wide | > 1280px | Max content width 1280px, centered |

---

## Dark Mode Rules

- Never use pure black (`#000000`) — use `#0F172A`
- Never use pure white text — use `#F1F5F9`
- All shadows: reduce opacity by 50% in dark mode
- Charts: increase contrast on data colors slightly
- Toggle: persists to localStorage, respects OS preference by default
-