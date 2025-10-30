# B.C GroupFund - Design Guidelines

## Design Approach: Fintech Dashboard System

**Selected Approach:** Design System (Material Design 3) with fintech app inspiration (Stripe Dashboard, Revolut, Cash App)

**Rationale:** Financial applications require trust, clarity, and data-heavy interfaces. Material Design 3 provides robust patterns for complex dashboards while maintaining mobile-first principles essential for M-Pesa integration.

**Core Principles:**
- Trust through clarity: Every number, status, and action must be immediately understandable
- Mobile-first financial UI: Optimized for African mobile usage patterns
- Offline-aware design: Clear sync status and data freshness indicators
- Role-based visual hierarchy: Different views for admins vs members

---

## Typography System

**Font Family:** Inter (via Google Fonts CDN) - exceptional readability for numbers and data

**Type Scale:**
- Display (Group name, totals): 32px/2rem, semibold (600)
- Heading 1 (Page titles): 24px/1.5rem, semibold (600)
- Heading 2 (Section headers): 20px/1.25rem, semibold (600)
- Heading 3 (Card titles): 16px/1rem, medium (500)
- Body Large (Primary content): 16px/1rem, regular (400)
- Body (Default text): 14px/0.875rem, regular (400)
- Caption (Metadata, timestamps): 12px/0.75rem, regular (400)
- Monospace (Financial amounts): JetBrains Mono, 16px/1rem, medium (500)

**Financial Number Treatment:**
- All monetary values use monospace font for scanability
- Large amounts (totals): 28px/1.75rem
- Standard amounts: 18px/1.125rem
- Inline amounts: 16px/1rem

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8 for consistent rhythm
- Component padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Card gaps: gap-4
- Icon-text gaps: gap-2

**Container Structure:**
- Mobile: Full width with px-4 padding
- Tablet/Desktop: max-w-7xl mx-auto with px-6

**Grid Patterns:**
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4
- Member list: Single column on mobile, 2-col on tablet
- Financial summaries: 2-col on mobile (metrics), 3-4 col on desktop

---

## Component Library

### Navigation
**Top Navigation Bar:**
- Fixed header with group name/logo left, sync status center, user menu right
- Height: h-16
- Includes offline/online indicator with icon (cloud-slash/cloud-check from Heroicons)

**Bottom Tab Bar (Mobile):**
- 5 main tabs: Dashboard, Contribute, Members, Files, More
- Icons from Heroicons (outline style)
- Active state with icon fill and label emphasis

**Sidebar (Desktop):**
- w-64 collapsible sidebar
- Group branding at top
- Navigation items with icons and labels
- Sync status footer

### Dashboard Cards

**Metric Cards:**
- Elevated surface with rounded corners (rounded-lg)
- Icon in top-left corner (p-3 circle background)
- Large number display (monospace, semibold)
- Label below in caption size
- Trend indicator (up/down arrow with percentage)

**Contribution Summary Card:**
- Member avatar + name
- Contribution amount (prominent, monospace)
- Progress bar showing contribution percentage
- Next due date indicator

**Profit Distribution Card:**
- Visual split showing 30% / 70% division
- Pie chart or horizontal stacked bar
- Breakdown of individual member shares
- Reinvestment tracking section

### Forms & Inputs

**Input Fields:**
- Label above input (text-sm, medium weight)
- Input field with border, rounded-md, p-3
- Focus states with border emphasis
- Helper text below (text-xs)
- Error states with icon and message

**Amount Input:**
- Large touch target (h-14 minimum)
- Monospace font for entered values
- Currency prefix (KES) displayed
- Number keypad optimization on mobile

**Date/Frequency Selectors:**
- Segmented button groups for frequency (Daily/Weekly/Monthly)
- Calendar picker for one-time dates
- Clear visual active state

### M-Pesa STK Push Interface

**Payment Modal:**
- Center screen overlay with backdrop
- Phone number confirmation display
- Large "Push to Pay" button (h-14, full-width)
- Status indicators: Waiting → Success/Failure
- Animation: Pulsing indicator during waiting state
- Countdown timer (60 seconds)

### Member Management

**Member Cards:**
- Avatar (or initials circle) prominent at left
- Name + role badge
- Contribution stats inline
- Action menu (three dots) at right
- Role badges: Admin (emphasis), Member (neutral), Pending (muted)

**Approval Queue:**
- List of pending actions
- Each item shows: Requester, Action type, Amount, Timestamp
- Approve/Reject action buttons
- Required approver count display

### File Storage

**File List:**
- Document icon + filename
- File size and upload date
- Download/view action
- Category tags (Constitution, Minutes, Reports)
- Upload button: Floating action button (FAB) bottom-right on mobile

### Data Tables

**Transaction History:**
- Sortable columns: Date, Member, Type, Amount, Status
- Row hover states
- Pagination at bottom
- Filter chips at top
- Export button in header

---

## Icons

**Library:** Heroicons (via CDN) - outline for navigation, solid for emphasis

**Usage Patterns:**
- Navigation: 24px outline icons
- Cards/metrics: 20px solid icons in accent containers
- Inline actions: 16px outline icons
- Status indicators: 20px solid icons with semantic meaning

---

## Animations & Interactions

**Minimal Motion Approach:**
- Sync status: Subtle rotation on cloud icon during sync
- Success states: Single check mark scale animation
- Page transitions: Simple fade (150ms)
- Loading states: Skeleton screens, no spinners
- Pull-to-refresh: Standard mobile pattern

**NO animations for:**
- Card hovers
- Button states (rely on design system defaults)
- Decorative transitions

---

## Offline/Sync Indicators

**Status Badge (always visible):**
- Top navigation bar, center position
- Online: "Synced" with green dot
- Syncing: "Syncing..." with animated icon
- Offline: "Offline" with amber dot
- Error: "Sync failed" with red dot

**Per-Item Sync Status:**
- Small icon next to recently synced items
- Timestamp: "Synced 2m ago"
- Pending changes marked with dot indicator

---

## Images

**No hero images** - This is a functional dashboard application, not a marketing site. All screens are data/functionality focused.

**Profile/Avatar Images:**
- Member avatars: 40px circles in lists, 80px in profiles
- Fallback: Colored circles with initials
- Group logo: 32px in nav, 120px in settings

---

## Responsive Breakpoints

- Mobile: < 768px (single column, bottom tabs)
- Tablet: 768px - 1024px (2-column grids, sidebar collapses)
- Desktop: > 1024px (3-column grids, persistent sidebar)

**Mobile-First Priorities:**
1. Quick contribution entry
2. Current balance visibility
3. M-Pesa payment access
4. Essential notifications