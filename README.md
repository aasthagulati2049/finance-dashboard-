# FinTrack — Personal Finance Dashboard

> **Your money, clearly.** An elegant, responsive, and secure personal finance dashboard built completely with vanilla technologies to help users monitor balances, organize budgets, review visual cashflow analytics, and consult a smart financial AI guide.

## 🚀 Live Demo

You can access the live, mobile-responsive application here:
👉 **[FinTrack Live Dashboard](https://aasthagulati2049.github.io/finance-dashboard-/)**

---

## 🌟 Key Features

FinTrack is organized as a client-side Single-Page Application (SPA) offering the following views:

- **Interactive Dashboard**: Welcomes users dynamically based on the time of day, rotates daily motivational financial quotes, displays 4 main KPI cards (Total Balance, Income, Expenses, Savings) with animated count-up values and custom sparklines, lists recent transactions, summarizes card balances, and tracks overall limits.
- **Transactions Log (Full CRUD)**: Allows users to add, edit, or delete transactions. Includes real-time text search, type filters (inflow vs. outflow), status filters (Completed, Pending, Failed), category selectors, custom range datepickers, multi-column sorting, and pagination.
- **Wallet & Card Manager**: Displays saved payment cards in a responsive card deck layout. Features credit card validation using the **Luhn Algorithm**, card number automatic spacing formatters, network logo auto-detection, and a bank deposit manager.
- **Budget Planner & Alerts**: Defines cumulative and category ceilings. Leverages warning systems that trigger notification badges and color changes (green `< 70%`, amber `70–90%`, red `> 90%`) when spending exceeds custom alert thresholds (e.g., 80%).
- **Financial Analytics**: Draws Cashflow trends over time (Line Chart), Spend breakdown distributions (Donut Chart with list toggles), Inflow categories (Bar Chart), and generates MoM growth indicators.
- **AI Assistant Chatbot**: Consists of an interactive chatbot layout with typing animations, prompt chip suggestion chips, voice mic input recognition (**Web Speech API**), and context-aware responses matching the user's active transactional stats.
- **Statements & Reports**: Displays summaries, preview directories, and exports statement spreadsheets directly to **CSV** or print-ready **PDF** layouts.
- **Regional Settings**: Swaps currencies (`INR (₹)`, `USD ($)`, `EUR (€)`) and system languages (`English`, `Hindi`) dynamically across all data widgets. Allows users to export backup JSON files or restore default datasets.
- **Help Center & Admin**: Searchable FAQ collapsing accordions and mock system latency controls, active sessions, and freeze permissions indicators.
- **Aesthetic Enhancements**: Glassmorphic headers and sidebars, subtle button clicks transitions, responsive mobile navbar widgets, and unified dark mode themes.

---

## 🛠️ Technology Stack

To ensure lightning-fast page loading and maximum portability, FinTrack is engineered purely on the client side without build configurations:

1. **HTML5**: Semantically structured templates for panels, modals, and tables.
2. **Vanilla CSS3**: Tailored layout grids, responsive breakpoints, custom dark mode variables, standard resets, custom scrollbars, and micro-interactions animations.
3. **Vanilla Javascript (ES6 Modules)**: Modular views rendering, local routing, data CRUD operations, and local storage serialization.
4. **Chart.js (CDN)**: Interactive line, donut, and bar chart components.
5. **Lucide Icons (CDN)**: Unified stroke-based icons.

---

## 📂 Project Structure

```
finance-dashboard/
├── index.html            # Main HTML entrypoint shell, templates, and overlays
├── style.css             # Main styling system, layout grids, variables, and dark theme
├── brandguidlines.md     # Reference document containing design tokens
├── gemini.md             # Product design instructions sheet
├── README.md             # Project documentation
└── js/
    ├── app.js            # Router coordinator, sidebar/theme control, notifications
    ├── data.js           # Central state storage, local storage sync, CRUD handlers
    ├── charts.js         # Chart.js loaders and SVG sparklines renderer
    ├── landing.js        # Landing page layout and onboarding clicks
    ├── auth.js           # Login & Signup layouts, input validations, password strength
    ├── dashboard.js      # Dashboard: KPI count-up animations, recent rows, action modals
    ├── transactions.js   # Transactions: search, filters, pagination, edit/delete portals
    ├── wallet.js         # Cards: Luhn validations, space-spacers, bank accounts lists
    ├── budget.js         # Budgets: spent progress, category ceilings sliders, alerts
    ├── analytics.js      # Analytics: charts wrappers, trends lists, MoM savings metrics
    ├── ai.js             # Chat UI, speech voice inputs recognition, mock response parser
    ├── reports.js        # Reports: statement preview grids, printing layouts, CSV exports
    ├── profile.js        # Profiles: account fields, sessions list, delete confirmations
    ├── settings.js       # Settings: currency selection, language, JSON backup exports
    ├── notifications.js  # Notifications: listings, unread badges, header dropdown bell
    ├── help.js           # Help: collapsing FAQs panels
    └── admin.js          # Admin: mock users directory and suspend buttons
```

---

## 🚀 Local Setup Instructions

FinTrack runs locally on any system with a simple local web server (needed to allow ES6 modules import configurations).

### Step 1: Clone the Repository
Clone this repository to your local computer:
```bash
git clone https://github.com/your-username/finance-dashboard.git
cd finance-dashboard
```

### Step 2: Spin Up a Local Server
Start a lightweight web server. You can use Python's built-in module:
```bash
python3 -m http.server 8000
```
*(Alternatively, you can use Node's `http-server` or VS Code's Live Server extension)*

### Step 3: Open in Browser
Open your browser and navigate to:
[http://localhost:8000](http://localhost:8000)

---

## 🧑‍💻 How to Test the Demo
1. On the landing page, click **See Live Demo** to automatically log in as `Aastha Gulati` with preset values.
2. Toggle the **Sun/Moon** icon in the header to check the dark mode.
3. Try adding or editing transactions and watch the dashboard metrics recalculate dynamically!
