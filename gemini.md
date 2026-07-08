# System Instructions: Personal Finance Dashboard

## Project Overview

Build a **personal finance dashboard** for tracking income, expenses, savings, and budget.
The app allows users to monitor their financial health, view transaction history, manage cards, and track spending against budget limits.

---

## Navigation Structure

### Top Navigation Tabs
- Dashboard (home/default view)
- Transactions
- Wallet
- Investments
- Budget
- Analytics
- AI Assistant
- Reports

### Header Elements
- Logo on left
- Search bar (centered)
- Notification icon with badge count
- User avatar with dropdown
- Dark/Light mode toggle
- Settings button

---

## Pages

---

## Landing Page

### Hero Section
- Headline: "Take Control of Your Finances"
- Subheadline: "Track income, expenses, savings and budgets — all in one place."
- CTA buttons: "Get Started" (primary), "See Demo" (secondary)
- Hero illustration or dashboard preview mockup

### Features Section
- 3-column grid of feature cards
- Icons + short descriptions for: Expense Tracking, Budget Management, Analytics, Card Management, AI Insights, Reports

### How It Works
- 3 steps with numbered icons: Sign Up → Connect Data → Track & Grow

### Footer
- Links: Privacy Policy, Terms of Service, Help Center
- Social media icons

---

## Login Page

### Form Fields
- Email input
- Password input (with show/hide toggle)
- "Remember me" checkbox
- "Forgot password?" link

### Actions
- Login button (primary)
- "Sign in with Google" button
- Link to Signup page

### States
- Loading: spinner on button
- Error: inline error message below field
- Success: redirect to Dashboard

---

## Signup Page

### Form Fields
- Full name
- Email
- Password (with strength indicator)
- Confirm password

### Actions
- Create Account button
- "Sign up with Google"
- Link to Login page

### Validation
- Real-time field validation
- Password strength meter (Weak / Fair / Strong)
- Error states for each field

---

## Dashboard Page

### Welcome Section
- Greeting based on time of day ("Good morning", "Good afternoon", "Good evening")
- User's first name
- Today's date (formatted: Monday, 26 June 2026)
- Motivational finance quote (rotates daily)
- Quick Action buttons:
  - Add Income
  - Add Expense
  - Transfer
  - Export Report

---

### Key Metrics Section (4 Cards)

**Card 1: Total Balance**
- Display current total balance
- Show percentage change from last month
- Indicate if change is positive (green ↑) or negative (red ↓)
- Small trend sparkline graph
- Currency selector dropdown
- Refresh button

Interactions:
- Hover: show last 6 months history tooltip
- Click: open detailed balance breakdown page

States:
- Loading: skeleton loader
- Empty: "No financial data available."
- Animation: count-up number animation on load

---

**Card 2: Income**
- Display total income for current month
- Show previous month's income
- Growth percentage with arrow indicator
- Mini sparkline chart
- "Breakdown" button

Interactions:
- Click: navigate to Income Details page

States:
- Loading: skeleton loader
- Empty: "No income recorded this month."

---

**Card 3: Expenses**
- Display total expenses for current month
- Show percentage change from last month
- Color: red tones if over budget, neutral otherwise

States:
- Loading: skeleton loader
- Empty: "No expenses recorded this month."

---

**Card 4: Total Savings**
- Display total savings (income minus expenses)
- Show percentage change from last month
- Color: green if positive, red if negative

States:
- Loading: skeleton loader
- Empty: "Start tracking to see your savings."

---

### Total Income Chart
- Bar chart showing monthly income
- Time period selector (dropdown): This month, Last 3 months, Last 6 months, This year
- Split data into two categories: Fixed income and Variable income
- X-axis: months (Jan–Dec)
- Y-axis: amounts
- Legend for Fixed vs Variable
- Tooltip on hover showing exact values

---

### Budget Chart
- Donut/pie chart showing budget allocation and spending
- Display total budget amount in center
- Display amount spent in center (below total)
- Break down by categories:
  - Housing
  - Travelling
  - Food & Grocery
  - Entertainment
  - Healthcare
  - Others
- Time period selector: This Month, Last Month, This Year
- Legend with category names and colors

---

### Recent Transactions Table
- Filter dropdown: This week, This month, All
- "See all" link → navigates to full Transactions page
- Table columns:
  - Avatar (showing initials)
  - Name (recipient/source)
  - Transaction ID
  - Status badge (Completed / Pending / Failed)
  - Date and time
  - Amount (+ for income, – for expense)
- Show 5–10 most recent transactions
- Pagination or "load more" button

States:
- Loading: skeleton rows
- Empty: "No recent transactions."

---

### Spending Limits Widget
- Display monthly payment / spending limit
- Show current amount spent
- Show limit amount
- Progress bar indicating usage percentage
- Color: green < 70%, orange 70–90%, red > 90%

---

### My Cards Widget
- Display saved payment cards
- "Add card" button
- Card preview showing:
  - Card network logo (Visa, Mastercard, Amex)
  - Masked card number (show last 4 digits only)
  - Cardholder name
  - Expiry date
  - Contactless payment indicator

---

## Transactions Page

### Features
- Full list of all transactions
- Search by name, ID, or notes
- Filter by:
  - Transaction type (Income / Expense / All)
  - Category
  - Status (Completed / Pending / Failed)
  - Date range (custom date picker)
- Sort by: Date, Amount, Name
- Pagination or infinite scroll

### Transaction List Display
Each row shows:
- Avatar with initials
- Recipient/source name
- Transaction ID
- Category tag
- Status badge
- Date and time
- Amount (show + for income, – for expense)

### Add Transaction
- Button: "Add Transaction" (top right)
- Form fields:
  - Type: Income or Expense (toggle)
  - Amount
  - Category (dropdown)
  - Recipient/Source name
  - Date (default to today)
  - Notes (optional)
- Save and Cancel buttons

### Edit/Delete Transaction
- Edit icon on each row → opens prefilled form
- Delete icon → confirmation modal before deletion

States:
- Loading: skeleton list
- Empty: "No transactions found. Add your first transaction."
- Error: "Failed to load transactions. Try again."

---

## Wallet Page

### My Cards Section
- List all saved cards
- "Add new card" button

Each card displays:
- Card network (Visa, Mastercard, Amex) logo
- Masked card number (show last 4 digits)
- Cardholder name
- Expiry date
- Edit card details button
- Delete card (with confirmation modal)

### Add Card Form
- Fields:
  - Card number (auto-format with spaces)
  - Cardholder name
  - Expiry date (MM/YY)
  - CVV (hidden input)
  - Card network (auto-detected or dropdown)
- Save and Cancel buttons
- Validation: Luhn check on card number, date not in past

### Linked Accounts Section
- List bank accounts linked to app
- Add new account button
- Each account shows: bank name, account type, masked number, balance

---

## Budget Page

### Budget Overview
- Total budget set for the month
- Total spent so far
- Remaining budget
- Overall progress bar

### Category Budgets
- List of budget categories with individual limits
- Each category shows:
  - Category icon and name
  - Budget limit (editable)
  - Amount spent
  - Progress bar
  - % used
- Add new category budget button
- Edit / Delete per category

### Budget Alerts
- Toggle to enable/disable alerts
- Alert threshold setting (e.g., alert at 80%)

States:
- Loading: skeleton
- Empty: "No budget set. Create your first budget."

---

## Analytics Page

### Overview Charts
- Line chart: Income vs Expenses over time
- Time period selector: Last 7 days, Last 30 days, Last 3 months, This year

### Spending Breakdown
- Pie/donut chart by category
- Table view toggle

### Income Sources
- Bar chart showing income by source/category

### Trends
- Month-over-month comparison
- Highlight biggest expense category
- Highlight biggest income source

### Insights Panel
- AI-generated text insights (e.g., "You spent 20% more on Food this month")

---

## AI Assistant Page

### Chat Interface
- Full-page chat UI
- User message bubbles (right)
- AI response bubbles (left)
- Typing indicator animation

### Suggested Prompts
- "How much did I spend this month?"
- "What's my biggest expense category?"
- "Give me a savings tip."
- "Compare this month to last month."

### Input
- Text input field
- Send button
- Voice input button (optional)

States:
- Loading: typing animation dots
- Error: "Unable to connect. Try again."
- Empty: Show suggested prompts

---

## Reports Page

### Report Types
- Monthly Summary
- Category Breakdown
- Income vs Expenses
- Savings Report
- Tax Summary (optional)

### Filters
- Date range picker
- Category filter
- Report type selector

### Actions
- Download as PDF button
- Download as CSV button
- Share report button

### Preview
- Inline report preview before download
- Charts included in report

---

## Profile Page

### User Info
- Avatar (uploadable)
- Full name (editable)
- Email (editable)
- Phone number
- Currency preference
- Language preference

### Security Section
- Change password
- Two-factor authentication toggle
- Active sessions list

### Actions
- Save changes button
- Delete account option (with confirmation)

---

## Settings Page

### Appearance
- Dark/Light mode toggle
- Font size selector
- Color theme selector

### Notifications
- Toggle: Email notifications
- Toggle: Push notifications
- Toggle: Budget alerts
- Toggle: Weekly summary email

### Data & Privacy
- Export all data (CSV/JSON)
- Delete all data

### Connected Apps
- List of integrations (if any)

---

## Notifications Page

### List View
- Each notification shows:
  - Icon (type indicator)
  - Title
  - Description
  - Timestamp
  - Read/Unread state

### Actions
- Mark all as read
- Delete notification
- Filter: All / Unread / Alerts

States:
- Empty: "You're all caught up! No notifications."

---

## Help Center Page

### Search
- Search bar for help articles

### Categories
- Getting Started
- Managing Transactions
- Budget & Goals
- Account & Security
- Billing

### FAQ Section
- Accordion-style expandable questions

### Contact Support
- Email support link
- Live chat button (if available)

---

## Admin Panel Page

### Overview Stats
- Total users
- Active users today
- Total transactions processed
- Revenue (if applicable)

### User Management
- Table of all users
- Search and filter
- View / Suspend / Delete user actions

### Transaction Logs
- Full audit log of all transactions
- Filter by date, user, status

### System Settings
- Maintenance mode toggle
- Feature flags

---

## Global States & Interactions

### Loading States
- All data-fetching components use skeleton loaders
- Buttons show spinner during async actions

### Empty States
- Every list/table has a friendly empty state message with an illustration

### Error States
- Inline errors for forms
- Toast notifications for async failures
- Retry buttons where applicable

### Animations
- Page transitions: fade-in slide-up
- KPI cards: count-up animation on load
- Charts: animate in on mount
- Sidebar: smooth open/close

### Responsive Behavior
- Mobile: bottom navigation bar replacing top tabs
- Tablet: collapsible sidebar
- Desktop: full sidebar + top header

### Accessibility
- All interactive elements keyboard-navigable
- ARIA labels on icons and buttons
- Sufficient color contrast ratios
- Screen reader support for charts (alt text)
-