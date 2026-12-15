# DukaanBrain (Dukan Brain)

A kinetic, intelligent operating system for small businesses and retail shops (*dukans*) that digitizes inventory, GST billing, order tracking, *udhaari* (khata) credit ledgers, customer CRM, analytics, and multilingual voice commands.

- **Live App:** https://sanjanagudwar-design.github.io/Dukkan-Brain/
- **Interactive Platform Tour & Live Demo:** https://sanjanagudwar-design.github.io/Dukkan-Brain/#/tour
- **Platform Documentation (PDF):** [DukaanBrain Overview & Guide (PDF)](./docs/DukaanBrain-Overview.pdf)

---

## What is DukaanBrain?

Small retail stores and kirana shops often juggle paper notebooks for *udhaari* (credit), manual GST bills, scattered orders, and guesswork on stock levels. **DukaanBrain** brings all daily shop workflows into one fast, mobile-friendly web app with browser `localStorage` persistence, printable GST receipts, real-time analytics, and a built-in Voice + Text Assistant supporting **English, Hindi, and Marathi** commands.

### Interactive Platform Tour
Not sure where to start? Open the **[Live Interactive Platform Tour](https://sanjanagudwar-design.github.io/Dukkan-Brain/#/tour)** for a guided 7-step walkthrough of every module—and click **Launch Live Demo** at any step to jump into the live app pre-loaded with realistic shop data.

---

## Core Features

- **Dashboard & Alerts:** 5 KPI cards (*Today's Revenue*, *Total Revenue*, *Products*, *Pending Udhaari*, *Customers*), 7-day revenue area chart, *Order Status* donut chart, *Recent Orders*, *Pending Udhaari* feed, *Low Stock Alerts*, and a top-right notification bell.
- **Inventory Control:** Searchable product catalog with category, SKU, selling/cost price, unit selection (`pcs`, `kg`, `liters`, `meters`, `boxes`, `packets`), low-stock alert thresholds, and quick `+/-` stock steppers.
- **GST Billing:** Paid/Pending/Total summary cards, multi-item GST invoice builder with discount calculation, status toggling, and printable GST receipts.
- **Orders Management:** Order creation with customer autocomplete, inventory-linked product selection (auto-deducting stock), payment methods (`Cash`, `UPI`, `Card`, `Credit`), and status filters.
- **Udhaari (Khata) Ledger:** Track pending & settled customer credit balances, due dates, phone numbers, and notes with one-click settlement.
- **Customer CRM & Analytics:** Customer directory with computed order count & total spend, 30-day sales chart, top-selling products leaderboard, and on-demand **AI Predictions**.
- **Voice + Text Assistant & `+` Quick Actions:** Floating `AI` assistant supporting speech and text commands, plus a floating `+` speed dial for 1-tap creation of Udhaari, Customers, Orders, Bills, or Inventory items.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Actions build & GitHub Pages deployment
├── docs/
│   └── DukaanBrain-Overview.pdf   # Printable platform overview & documentation PDF
├── index.html                     # App entry HTML & metadata
├── vite.config.js                 # Vite + Tailwind CSS v4 config (relative base for Pages)
├── package.json
└── src/
    ├── App.jsx                    # Hash router, auth flow, and state management
    ├── index.css                  # Tailwind CSS v4 styles
    ├── main.jsx                   # React root mount
    ├── components/
    │   ├── LoadingScreen.jsx      # Initial branded splash/loader screen
    │   ├── Modal.jsx              # Accessible dialog modal
    │   ├── QuickActions.jsx       # Floating + quick-create speed dial menu
    │   ├── Sidebar.jsx            # Collapsible dark sidebar navigation
    │   └── VoiceAssistant.jsx     # Floating Voice + Text AI assistant
    ├── lib/
    │   ├── format.js              # INR currency, date series, and GST/total helpers
    │   └── store.js               # localStorage persistence, demo data, and AI insights
    └── pages/
        ├── Analytics.jsx          # 30-day sales chart, top products & AI predictions
        ├── Billing.jsx            # GST invoicing & printable receipts
        ├── Customers.jsx          # Customer directory & spend stats
        ├── Dashboard.jsx          # KPI overview, Order Status donut & Udhaari alerts
        ├── Inventory.jsx          # Product CRUD & low-stock alerts
        ├── LandingPage.jsx        # Public Dukan.Brain front/landing page
        ├── LoginPage.jsx          # Welcome to Dukan Brain sign-in / sign-up page
        ├── Orders.jsx             # Order management & stock deduction
        ├── PlatformTour.jsx       # Interactive 7-step tour & live demo launcher
        └── Udhaari.jsx            # Customer credit (khata) ledger
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment

Every push to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml) to build `./dist` and deploy to **GitHub Pages**:
- App: https://sanjanagudwar-design.github.io/Dukkan-Brain/
- Interactive Tour: https://sanjanagudwar-design.github.io/Dukkan-Brain/#/tour
