# oneHundred - SaaS Design Guidelines

## Design Philosophy
Create a REAL, production-grade SaaS platform that feels serious, safe, and clear. This is a practical tool, not a motivational app. Design inspiration: Notion, Linear, Stripe Dashboard, Airbnb, Duolingo (calm mode), Vercel.

**Emotional Goal**: Users should feel "This feels serious, safe, and finally clear."

## Visual Design System

### Typography
- **Font Family**: Inter or SF Pro (modern SaaS standard)
- **Hierarchy**: Clear, accessibility-focused contrast
- **Sizes**: Consistent scale for headings (text-3xl, text-2xl, text-xl), body (text-base), and labels (text-sm)
- **Weights**: Regular (400) for body, Medium (500) for labels, Semibold (600) for headings, Bold (700) sparingly

### Color System
- **Base**: Neutral grayscale-heavy UI (light mode primary, dark mode ready)
- **Primary Accent**: ONE calm color (soft blue or sage green) used only to guide attention
- **Semantic Colors**: Success (green), Warning (amber), Error (red) - muted tones
- **Backgrounds**: Clean white/gray-50 for main areas, gray-100/200 for cards
- **Text**: Gray-900 for primary, gray-600 for secondary, gray-400 for tertiary

### Layout & Spacing
- **Spacing Scale**: Consistent Tailwind units - primarily p-4, p-6, p-8, gap-4, gap-6 for major sections
- **Container**: max-w-7xl for dashboard content areas
- **Grid**: 12-column grid system, card-based layouts
- **Elevation**: Subtle shadows (shadow-sm, shadow-md) instead of heavy borders
- **Borders**: Soft dividers (border-gray-200) to separate content, minimal use

### Components Design

**Sidebar Navigation**
- Collapsible (icon-only collapsed state)
- Width: 256px expanded, 64px collapsed
- Clean list items with icons (Heroicons)
- Active state with subtle background and accent color

**Top Navbar**
- Fixed, minimal height (h-16)
- Language switcher (flags + dropdown)
- User menu (avatar + dropdown)
- Clean white background with subtle bottom border

**Cards**
- Rounded corners (rounded-lg)
- Soft shadows (shadow-sm hover:shadow-md)
- Padding: p-6 standard
- White background with subtle hover states

**Progress Indicators**
- Clean progress bars with percentage labels
- Calm accent color fill
- Height: h-2 or h-3
- Rounded ends (rounded-full)

**Buttons**
- Primary: Accent color background, white text, rounded-lg, px-6 py-2.5
- Secondary: Gray background, dark text
- Ghost: Transparent with hover background
- All with subtle hover transitions

**Forms**
- Clean input fields with border-gray-300
- Focus ring in accent color
- Labels above inputs (text-sm, font-medium)
- Helper text below (text-sm, text-gray-600)

**Stepper/Progress**
- Horizontal numbered steps for onboarding
- Connected with lines
- Current step highlighted in accent
- Completed steps with checkmarks

## Page-Specific Layouts

### Landing Page (/)
- **Hero**: Clean, centered value proposition with single CTA button
- **3-Step Explanation**: Card-based grid (3 columns desktop, stack mobile)
- **No Images**: Focus on typography and clarity, minimal decorative elements
- **CTA**: "Start your journey" - prominent, accent-colored button

### Smart Registration (/onboarding)
- **One Question Per Screen**: Centered card layout (max-w-2xl)
- **Progress Bar**: Top of screen showing step completion
- **Calm Microcopy**: Non-judgmental, supportive text
- **Navigation**: Next/Back buttons at bottom

### Main Dashboard (/dashboard)
- **Layout**: Sidebar (left) + Main content area (right)
- **Key Elements**:
  - Progress toward 100% (large circular or bar chart)
  - "Next best action" card (prominent, accent border)
  - Roadmap/checklist hybrid (expandable sections)
  - Locked/unlocked visual states (opacity, lock icons)

### CV Builder (/cv-builder)
- **Split View**: Form (left 50%) + Live Preview (right 50%)
- **Auto-save Indicator**: Subtle "Saved" text with checkmark
- **Form Sections**: Collapsible panels for different CV sections

### Interview Preparation (/interview)
- **Checklist UI**: Expandable cards per topic
- **Progress Per Section**: Mini progress bars on each card
- **Check/Uncheck**: Clear checkbox interactions

### Skill Hub (/skills)
- **Card Grid**: 2-3 columns of learning modules
- **Progress Bars**: On each card showing completion
- **Module States**: Not started, in progress, completed (visual indicators)

## Internationalization Design
- **Language Switcher**: Flag icons in top navbar, dropdown for 4 languages (EN, RO, RU, DE)
- **Flexible Layouts**: Account for longer German/Russian text
- **No Hard-coded Text**: All UI text through i18n system
- **RTL-Ready Structure**: Use logical properties (start/end vs left/right)

## Animation Guidelines (GSAP)
- **Subtle Only**: SaaS-grade, professional animations
- **Use Cases**: Page transitions (fade), card reveals (slide up), progress fills
- **Duration**: 200-400ms for micro-interactions, 600ms for page transitions
- **Easing**: Ease-out for natural feel
- **NO**: Distracting effects, constant motion, heavy animations

## Responsive Behavior
- **Desktop-First**: Optimize for 1440px+ screens
- **Breakpoints**: xl: 1280px, lg: 1024px, md: 768px, sm: 640px
- **Sidebar**: Full on desktop, hamburger menu on mobile
- **Cards**: 3 cols → 2 cols → 1 col responsive grid
- **Touch**: Appropriate tap targets (min 44px) on mobile

## Key UX Principles
- SaaS clarity over visual effects
- Always show the next step
- Never overwhelm users
- Reduce cognitive load
- Guide users quietly without hand-holding
- Professional, not playful