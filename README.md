# AI Digital Marketer – Frontend (Next.js)

## Purpose
This frontend is the **control room** for non-technical users.
It hides complexity and shows only decisions, outcomes, and actions.

Users should feel:
“I’m running my business — not managing marketing tools.”

---

## UX Philosophy

- Chat-first interaction
- One goal per screen
- Plain business language
- AI explains everything
- Advanced data hidden by default

---

## Frontend Workflow

1. User answers simple onboarding questions
2. AI presents a strategy
3. User approves or edits
4. Dashboard shows results
5. AI suggests next actions
6. User stays in control

---

## Folder Structure & Use Cases

### `app/`
Next.js App Router structure.

#### `layout.tsx`
- Global layout
- Navigation, fonts, theme

#### `globals.css`
- Global styles
- Base UI consistency

#### `page.tsx`
- Landing page
- Product positioning

---

## Onboarding (`app/onboarding/`)

### Purpose
Collect minimum info to let AI do the work.

### `page.tsx`
- Chat-style onboarding container

### `steps/`
- `business.tsx` – Business details
- `goals.tsx` – Sales / Leads / Awareness
- `budget.tsx` – Budget range
- `platforms.tsx` – Google / Meta / etc

---

## Authentication (`app/auth/`)

### `callback/page.tsx`
- Handles OAuth redirect
- Exchanges tokens securely

---

## Dashboard (`app/dashboard/`)

### `layout.tsx`
- Dashboard navigation
- Protected routes

### `page.tsx`
- Overview screen
- KPIs & status

### Modules
- `strategy/` – AI plans & approvals
- `content/` – Posts, ads, previews
- `campaigns/` – Running campaigns
- `analytics/` – Simplified results
- `reports/` – Weekly/monthly summaries
- `settings/` – Preferences & limits

---

## Components

### `components/ui/`
Reusable UI blocks:
- Buttons
- Cards
- Modals
- Badges

### `components/chat/`
- AIChat – main interaction
- MessageBubble – conversation UI

### `components/dashboard/`
- KPIBlock – numbers users care about
- StatusIndicator – good / warning / issue
- ActionPanel – approve / pause / scale

---

## Hooks (`hooks/`)
Custom React hooks:
- `useAuth` – user session
- `useDashboard` – dashboard data
- `useAIChat` – AI interactions

---

## State Management (`store/`)
- Lightweight global state
- Auth, business, UI preferences

---

## Lib (`lib/`)
- API calls to backend
- Auth helpers
- WebSocket connections

---

## Styles (`styles/`)
- Theme variables
- Brand colors
- Consistent UX

---

## Public (`public/`)
- Icons
- Static assets

---

## Frontend Design Rules

- No marketing jargon
- No raw charts by default
- Visual indicators over numbers
- Mobile-first
- Fast feedback

---

## Why This Frontend Works

❌ Typical dashboards overwhelm users  
✅ This frontend **guides decisions**

Users don’t learn marketing.
They learn **what to do next**.

---

## Final Note

This frontend is designed for:
- Small business owners
- Founders
- Agencies
- Non-technical users

The AI does the thinking.
The user stays in control.
