# DukaanBrain (Dukan Brain)

A kinetic, intelligent operating system for small businesses that digitizes inventory, sales, billing, and customer management with built-in AI insights and voice-driven commands.

**Live Website:** https://sanjanagudwar-design.github.io/Dukkan-Brain/

---

## Features

- **Dashboard:** Today's revenue, total revenue, product & low-stock counts, customer count, 7-day revenue area chart, recent orders, low-stock alerts, and one-click sample data loader.
- **Inventory:** Searchable product catalog with category, SKU, selling/cost price, unit selection (`pcs`, `kg`, `liters`, `meters`, `boxes`, `packets`), low-stock alert thresholds, and quick stock `+/-` adjustments.
- **Billing:** Paid/Pending/Total summary cards, dynamic multi-item GST invoice builder with discount calculation, status toggling, and printable invoice view.
- **Orders:** Order creation with customer autocomplete, inventory-linked product selection (auto-deducting stock), payment methods (`Cash`, `UPI`, `Card`, `Credit`), and status tracking.
- **Customers:** Searchable customer directory with contact details, notes, and computed order count & total spend.
- **Udhaari (Khata):** Credit ledger tracking pending & settled customer balances, due dates, and one-click settlement.
- **Analytics:** Total revenue, average order value, fulfillment completion rate, 30-day sales chart, top-selling products, and on-demand **AI Predictions**.
- **Quick Actions (`+` Speed Dial) & Voice Assistant:** Floating `+` quick-create buttons for Udhaari, Customer, Order, Bill, and Inventory, plus a floating `AI` assistant supporting speech and text commands.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Actions build & GitHub Pages deployment
├── index.html                     # App entry HTML & metadata
├── vite.config.js                 # Vite + Tailwind CSS v4 config (relative base for Pages)
├── package.json
└── src/
    ├── App.jsx                    # Hash router, layout shell, and state management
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

Every push to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml) to build `./dist` and deploy to **GitHub Pages** at https://sanjanagudwar-design.github.io/Dukkan-Brain/.
