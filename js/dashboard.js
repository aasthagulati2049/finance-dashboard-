/*
  FinTrack - Dashboard View Module
  Renders KPI metrics, sparklines, recent transactions, spending progress, and card widgets.
*/

import { getAppState, saveAppState, getDashboardStats, addTransaction, searchAndFilterTransactions, getQuotes } from './data.js';
import { navigate, showToast, showModal, hideModal } from './app.js';
import { renderSparkline, renderDashboardCharts } from './charts.js';

// --- Formatter Helper ---
export const formatCurrency = (val, currencyCode = 'INR') => {
  const symbol = currencyCode === 'INR' ? '₹' : currencyCode === 'USD' ? '$' : '€';
  
  if (currencyCode === 'INR') {
    // Indian formatting (Lakhs, Crores)
    const x = val.toFixed(2).split('.');
    let last3 = x[0].substring(x[0].length - 3);
    const otherNumbers = x[0].substring(0, x[0].length - 3);
    if (otherNumbers !== '') {
      last3 = ',' + last3;
    }
    const res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + last3 + '.' + x[1];
    return `${symbol}${res}`;
  } else {
    // International formatting
    return `${symbol}${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
};

const renderDashboardView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();
  const stats = getDashboardStats();

  // 1. Time-of-day Greeting
  const now = new Date();
  const hours = now.getHours();
  let greeting = "Good morning";
  if (hours >= 12 && hours < 17) greeting = "Good afternoon";
  else if (hours >= 17) greeting = "Good evening";

  // Formatted Date
  const dateOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  const formattedDate = now.toLocaleDateString('en-US', dateOptions);

  // Rotating Quote based on date
  const quotes = getQuotes();
  const quoteOfTheDay = quotes[now.getDate() % quotes.length];

  // Current currency
  const currency = state.user.currency || 'INR';

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- WELCOME SECTION -->
      <section style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--spacing-md);">
        <div>
          <h1 class="text-h1">${greeting}, ${state.user.firstName}!</h1>
          <p class="text-muted-color" style="margin-top: 4px;">${formattedDate}</p>
          <div style="margin-top: var(--spacing-sm); padding: 8px 12px; border-left: 3px solid var(--color-primary-blue); background-color: var(--bg-surface); border-radius: 0 var(--radius-md) var(--radius-md) 0; max-width: 600px;">
            <p class="text-sm text-secondary-color" style="font-style: italic;">"${quoteOfTheDay}"</p>
          </div>
        </div>
        
        <!-- Quick Action Buttons -->
        <div style="display: flex; gap: var(--spacing-sm); flex-wrap: wrap;">
          <button id="quick-add-income" class="btn btn-secondary">
            <i data-lucide="arrow-down-left" class="text-success"></i>
            <span>Add Income</span>
          </button>
          <button id="quick-add-expense" class="btn btn-secondary">
            <i data-lucide="arrow-up-right" class="text-danger"></i>
            <span>Add Expense</span>
          </button>
          <button id="quick-transfer" class="btn btn-secondary">
            <i data-lucide="arrow-left-right" class="text-primary-color"></i>
            <span>Transfer</span>
          </button>
          <button id="quick-export" class="btn btn-primary">
            <i data-lucide="download"></i>
            <span>Export Report</span>
          </button>
        </div>
      </section>

      <!-- KEY METRICS CARDS (4) -->
      <section class="grid-4">
        
        <!-- CARD 1: Total Balance -->
        <div class="card kpi-card card-hoverable" id="kpi-card-balance" style="cursor: pointer;">
          <div class="kpi-header">
            <span class="kpi-title">Total Balance</span>
            <div style="display: flex; gap: var(--spacing-xs); align-items: center;">
              <!-- Currency selector -->
              <select id="kpi-currency-selector" style="border: none; background: none; font-size: 11px; font-weight: 600; color: var(--text-secondary); cursor: pointer; outline: none;">
                <option value="INR" ${currency === 'INR' ? 'selected' : ''}>INR (₹)</option>
                <option value="USD" ${currency === 'USD' ? 'selected' : ''}>USD ($)</option>
                <option value="EUR" ${currency === 'EUR' ? 'selected' : ''}>EUR (€)</option>
              </select>
              <button id="kpi-balance-refresh" class="icon-btn" style="width: 24px; height: 24px;" aria-label="Refresh Balance">
                <i data-lucide="rotate-cw" style="width: 12px; height: 12px;"></i>
              </button>
            </div>
          </div>
          <div class="kpi-value" id="val-balance">0.00</div>
          <div class="kpi-trend ${stats.changes.balance.type}">
            <i data-lucide="${stats.changes.balance.type === 'positive' ? 'trending-up' : 'trending-down'}" style="width: 14px; height: 14px;"></i>
            <span>${stats.changes.balance.type === 'positive' ? '+' : '-'}${stats.changes.balance.value}% from last month</span>
          </div>
          <div class="kpi-sparkline" id="sparkline-balance"></div>
        </div>

        <!-- CARD 2: Income -->
        <div class="card kpi-card card-hoverable" id="kpi-card-income" style="cursor: pointer;">
          <div class="kpi-header">
            <span class="kpi-title">Monthly Income</span>
            <button class="btn btn-ghost" style="padding: 2px 6px; font-size: 11px; height: 20px; font-weight: 600;">Breakdown</button>
          </div>
          <div class="kpi-value" id="val-income">0.00</div>
          <div class="kpi-trend ${stats.changes.income.type}">
            <i data-lucide="trending-up" style="width: 14px; height: 14px;"></i>
            <span>+${stats.changes.income.value}% from last month</span>
          </div>
          <div class="kpi-sparkline" id="sparkline-income"></div>
        </div>

        <!-- CARD 3: Expenses -->
        <div class="card kpi-card card-hoverable" id="kpi-card-expenses" style="cursor: pointer;">
          <div class="kpi-header">
            <span class="kpi-title">Monthly Expenses</span>
            <i data-lucide="shopping-bag" style="width: 16px; height: 16px; color: var(--text-muted);"></i>
          </div>
          <div class="kpi-value" id="val-expenses">0.00</div>
          <div class="kpi-trend ${stats.changes.expenses.type === 'positive' ? 'negative' : 'positive'}">
            <i data-lucide="trending-down" style="width: 14px; height: 14px;"></i>
            <span>-${stats.changes.expenses.value}% from last month</span>
          </div>
          <div class="kpi-sparkline" id="sparkline-expenses"></div>
        </div>

        <!-- CARD 4: Savings -->
        <div class="card kpi-card card-hoverable" id="kpi-card-savings" style="cursor: pointer;">
          <div class="kpi-header">
            <span class="kpi-title">Net Savings</span>
            <i data-lucide="piggy-bank" style="width: 16px; height: 16px; color: var(--text-muted);"></i>
          </div>
          <div class="kpi-value" id="val-savings">0.00</div>
          <div class="kpi-trend ${stats.changes.savings.type}">
            <i data-lucide="trending-up" style="width: 14px; height: 14px;"></i>
            <span>+${stats.changes.savings.value}% from last month</span>
          </div>
          <div class="kpi-sparkline" id="sparkline-savings"></div>
        </div>

      </section>

      <!-- CHARTS GRIDS -->
      <section class="grid-cols-2-1">
        
        <!-- Total Income Monthly Chart -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg);">
            <h3 class="text-h3">Total Income Analysis</h3>
            <select id="income-chart-period" class="form-control" style="width: 140px; height: 32px; padding: 0 8px;">
              <option value="this-month">This Month</option>
              <option value="last-3">Last 3 Months</option>
              <option value="last-6" selected>Last 6 Months</option>
              <option value="this-year">This Year</option>
            </select>
          </div>
          <div style="position: relative; height: 260px; width: 100%;">
            <canvas id="incomeBarChartCanvas"></canvas>
          </div>
        </div>

        <!-- Budget Allocation Chart -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg);">
            <h3 class="text-h3">Budget Spending</h3>
            <select id="budget-chart-period" class="form-control" style="width: 120px; height: 32px; padding: 0 8px;">
              <option value="this-month">This Month</option>
              <option value="last-month">Last Month</option>
            </select>
          </div>
          <div style="position: relative; height: 260px; width: 100%; display: flex; align-items: center; justify-content: center;">
            <canvas id="budgetDonutChartCanvas" style="max-height: 240px;"></canvas>
          </div>
        </div>

      </section>

      <!-- DATA TABLES & WIDGETS -->
      <section class="grid-cols-2-1">
        
        <!-- Recent Transactions -->
        <div class="card" style="display: flex; flex-direction: column;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
            <h3 class="text-h3">Recent Transactions</h3>
            <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
              <select id="recent-txn-filter" style="border: none; background: none; font-size: 12px; font-weight: 600; color: var(--color-primary-blue); cursor: pointer; outline: none;">
                <option value="all">All Transactions</option>
                <option value="week">This Week</option>
                <option value="month" selected>This Month</option>
              </select>
              <a href="#" id="recent-see-all-link" style="font-size: 12px; font-weight: 600;">See all</a>
            </div>
          </div>
          
          <div class="table-container" style="flex: 1;">
            <table class="table">
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>ID</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th style="text-align: right;">Amount</th>
                </tr>
              </thead>
              <tbody id="recent-txn-tbody">
                <!-- Loaded dynamically -->
              </tbody>
            </table>
          </div>
        </div>

        <!-- Widgets Stack (Limit + Cards) -->
        <div style="display: flex; flex-direction: column; gap: var(--spacing-lg);">
          
          <!-- Spending Limits Widget -->
          <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
            <h3 class="text-h3">Spending Limit</h3>
            
            <!-- Limit summary math -->
            <div id="spending-limit-summary">
              <!-- Rendered dynamically -->
            </div>
            
            <div class="progress-container">
              <div class="progress-track">
                <div id="spending-limit-progress-bar" class="progress-fill" style="width: 0%;"></div>
              </div>
            </div>
          </div>

          <!-- Saved Cards Widget -->
          <div class="card" style="display: flex; flex-direction: column; gap: var(--spacing-md);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <h3 class="text-h3">My Cards</h3>
              <button id="dashboard-add-card-btn" class="btn btn-ghost" style="padding: 4px var(--spacing-sm); font-size: 12px;">
                <i data-lucide="plus" style="width: 14px; height: 14px;"></i>
                <span>Add Card</span>
              </button>
            </div>
            
            <!-- Cards Carousel / Grid preview -->
            <div style="display: flex; overflow-x: auto; gap: var(--spacing-md); padding-bottom: 8px; scroll-snap-type: x mandatory;" id="dashboard-cards-list">
              <!-- Loaded dynamically -->
            </div>
          </div>

        </div>

      </section>

    </div>
  `;

  // --- Dynamic Renders & Initializations ---

  // 1. Trigger Metric values Count-up Animations
  const animateCountUp = (elementId, endValue, isCurrency = true) => {
    const el = document.getElementById(elementId);
    if (!el) return;

    let start = 0;
    const duration = 800; // ms
    const stepTime = 15; // ms
    const steps = Math.ceil(duration / stepTime);
    const increment = endValue / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      start += increment;
      if (currentStep >= steps) {
        clearInterval(timer);
        el.textContent = isCurrency ? formatCurrency(endValue, currency) : endValue.toFixed(0);
      } else {
        el.textContent = isCurrency ? formatCurrency(start, currency) : start.toFixed(0);
      }
    }, stepTime);
  };

  animateCountUp('val-balance', stats.totalBalance);
  animateCountUp('val-income', stats.currentIncome);
  animateCountUp('val-expenses', stats.currentExpenses);
  animateCountUp('val-savings', stats.currentSavings);

  // 2. Render Sparklines
  renderSparkline('sparkline-balance', [135000, 137000, 136000, 139000, 138000, stats.totalBalance], 'blue');
  renderSparkline('sparkline-income', [120000, 140000, 130000, 150000, 145000, stats.currentIncome], 'green');
  renderSparkline('sparkline-expenses', [52000, 48000, 58000, 50000, 54000, stats.currentExpenses], stats.currentExpenses > 50000 ? 'red' : 'blue');
  renderSparkline('sparkline-savings', [83000, 89000, 78000, 100000, 91000, stats.currentSavings], stats.currentSavings > 0 ? 'green' : 'red');

  // 3. Render Table Transactions
  const renderRecentTransactions = () => {
    const tbody = document.getElementById('recent-txn-tbody');
    const filterSelect = document.getElementById('recent-txn-filter');
    if (!tbody || !filterSelect) return;

    const filterVal = filterSelect.value;
    let txns = searchAndFilterTransactions(null, { sortBy: "date-desc" });

    if (filterVal === 'week') {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      txns = txns.filter(t => new Date(t.date) >= oneWeekAgo);
    } else if (filterVal === 'month') {
      const now = new Date();
      txns = txns.filter(t => {
        const d = new Date(t.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
    }

    // Limit to 5 items
    const displayTxns = txns.slice(0, 5);

    if (displayTxns.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; padding: var(--spacing-lg); color: var(--text-secondary);">
            No recent transactions found.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = displayTxns.map(t => {
      const d = new Date(t.date);
      const formattedTime = d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
      
      const badgeClass = t.status === 'Completed' ? 'badge-completed' : t.status === 'Pending' ? 'badge-pending' : 'badge-failed';
      const amountPrefix = t.type === 'income' ? '+' : '-';
      const amountClass = t.type === 'income' ? 'text-success' : 'text-primary';

      const initials = t.name.split(" ").map(w => w[0]).join("").slice(0, 2);

      return `
        <tr>
          <td>
            <div style="display: flex; gap: var(--spacing-sm); align-items: center;">
              <div class="avatar-circle font-mono" style="width: 32px; height: 32px; font-size: 11px; background-color: var(--color-primary-blue); font-weight: 600;">${initials}</div>
              <div>
                <p style="font-weight: 600; color: var(--text-headings);">${t.name}</p>
                <p class="text-caption text-muted-color">${t.category}</p>
              </div>
            </div>
          </td>
          <td class="font-mono text-muted-color">${t.id}</td>
          <td><span class="badge ${badgeClass}">${t.status}</span></td>
          <td class="text-sm text-secondary-color">${formattedTime}</td>
          <td class="font-mono ${amountClass}" style="text-align: right; font-weight: 600;">
            ${amountPrefix}${formatCurrency(t.amount, currency)}
          </td>
        </tr>
      `;
    }).join("");
  };

  renderRecentTransactions();

  // 4. Render Spending Limits progress
  const renderSpendingLimits = () => {
    const summary = document.getElementById('spending-limit-summary');
    const bar = document.getElementById('spending-limit-progress-bar');
    if (!summary || !bar) return;

    // Calculate sum of budgets limits vs spent
    const budgets = state.budgets;
    let totalLimit = 0;
    let totalSpent = 0;
    Object.values(budgets).forEach(b => {
      totalLimit += b.limit;
      totalSpent += b.spent;
    });

    const pct = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;
    
    summary.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 4px;">
        <div>
          <span style="font-size: 24px; font-weight: 700; color: var(--text-headings);">${formatCurrency(totalSpent, currency)}</span>
          <span class="text-sm text-secondary-color">spent of ${formatCurrency(totalLimit, currency)} limit</span>
        </div>
        <span class="font-mono" style="font-weight: 600; font-size: 16px; color: ${pct > 90 ? 'var(--color-danger-red)' : pct > 70 ? 'var(--color-warning-orange)' : 'var(--color-success-green)'}">${pct.toFixed(1)}%</span>
      </div>
    `;

    bar.style.width = `${Math.min(pct, 100)}%`;
    bar.className = 'progress-fill';
    if (pct < 70) bar.classList.add('safe');
    else if (pct <= 90) bar.classList.add('warning');
    else bar.classList.add('danger');
  };

  renderSpendingLimits();

  // 5. Render Cards Deck
  const renderDashboardCards = () => {
    const list = document.getElementById('dashboard-cards-list');
    if (!list) return;

    const cards = state.cards;

    if (cards.length === 0) {
      list.innerHTML = `
        <div style="text-align: center; padding: var(--spacing-md); width: 100%; color: var(--text-muted);">
          No saved cards found. Click "Add Card" to register one.
        </div>
      `;
      return;
    }

    list.innerHTML = cards.map(c => `
      <div class="credit-card card-theme-${c.theme}" style="scroll-snap-align: start; flex-shrink: 0;">
        <div class="card-network">
          <div class="card-chip"></div>
          <span class="card-network-logo">${c.network}</span>
        </div>
        <div class="card-number">•••• •••• •••• ${c.last4}</div>
        <div class="card-holder-info">
          <div>
            <div style="font-size: 9px; opacity: 0.7; text-transform: uppercase;">Card Holder</div>
            <div class="card-holder-name">${c.holder}</div>
          </div>
          <div>
            <div style="font-size: 9px; opacity: 0.7; text-transform: uppercase; text-align: right;">Expires</div>
            <div class="card-expiry">${c.expiry}</div>
          </div>
        </div>
      </div>
    `).join("");
  };

  renderDashboardCards();

  // 6. Draw Dashboard Charts (Chart.js callbacks in charts.js)
  renderDashboardCharts(state);

  // --- Bind Event Listeners ---

  // Currency select re-renders values
  document.getElementById('kpi-currency-selector').onchange = (e) => {
    const selectVal = e.target.value;
    state.user.currency = selectVal;
    saveAppState(state);
    // Reload whole view immediately with new currency symbol formatting
    renderDashboardView();
  };

  // Balance Refresh click
  document.getElementById('kpi-balance-refresh').onclick = (e) => {
    e.stopPropagation();
    const icon = e.currentTarget.querySelector('i');
    icon.style.transition = 'transform 0.8s ease-in-out';
    icon.style.transform = 'rotate(360deg)';
    
    setTimeout(() => {
      icon.style.transform = 'rotate(0deg)';
      showToast("Balance Synced", "All bank accounts refreshed successfully.", "success");
      renderDashboardView();
    }, 800);
  };

  // Recent transactions period filter
  document.getElementById('recent-txn-filter').onchange = () => {
    renderRecentTransactions();
  };

  // Card clicks (KPI breakdown navigation)
  document.getElementById('kpi-card-balance').onclick = (e) => {
    if (e.target.tagName !== 'SELECT' && !e.target.closest('button')) {
      navigate('wallet');
    }
  };
  document.getElementById('kpi-card-income').onclick = () => navigate('analytics');
  document.getElementById('kpi-card-expenses').onclick = () => navigate('analytics');
  document.getElementById('kpi-card-savings').onclick = () => navigate('analytics');
  document.getElementById('recent-see-all-link').onclick = (e) => {
    e.preventDefault();
    navigate('transactions');
  };

  // Quick actions modal openers
  document.getElementById('quick-add-income').onclick = () => {
    openQuickActionModal('income');
  };
  document.getElementById('quick-add-expense').onclick = () => {
    openQuickActionModal('expense');
  };
  document.getElementById('quick-transfer').onclick = () => {
    showToast("Transfer System", "Internal bank balance transfer completed successfully.", "success");
  };
  document.getElementById('quick-export').onclick = () => navigate('reports');
  document.getElementById('dashboard-add-card-btn').onclick = () => showModal('card-modal');
  
  // Custom Hover balances breakdowns overlay tooltips
  const balanceKpiCard = document.getElementById('kpi-card-balance');
  balanceKpiCard.title = "Linked breakdown: HDFC Bank, ICICI Bank, SBI Bank";
};

// --- Quick Modal Action Handler ---
const openQuickActionModal = (type) => {
  const title = document.getElementById('quick-action-title');
  const typeField = document.getElementById('quick-type');
  const sourceField = document.getElementById('quick-source-field');
  const categoryField = document.getElementById('quick-category-field');
  const form = document.getElementById('quick-action-form');
  const categorySelect = document.getElementById('quick-category');

  form.reset();

  typeField.value = type;
  if (type === 'income') {
    title.textContent = "Add Quick Income";
    sourceField.style.display = 'flex';
    categoryField.style.display = 'none';
  } else {
    title.textContent = "Add Quick Expense";
    sourceField.style.display = 'none';
    categoryField.style.display = 'flex';
    
    // Fill categories
    const categories = ["Housing", "Travelling", "Food & Grocery", "Entertainment", "Healthcare", "Others"];
    categorySelect.innerHTML = categories.map(c => `<option value="${c}">${c}</option>`).join("");
  }

  showModal('quick-action-modal');

  form.onsubmit = (e) => {
    e.preventDefault();
    const amount = document.getElementById('quick-amount').value;
    const name = type === 'income' 
      ? (document.getElementById('quick-source').value || "Quick income source") 
      : "Quick expense purchase";
    const category = type === 'income' ? 'Fixed income' : categorySelect.value;
    const date = new Date().toISOString();

    addTransaction(type, amount, name, category, date, "Added via dashboard quick buttons.");
    hideModal('quick-action-modal');
    showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} Added`, `${name} of ${formatCurrency(parseFloat(amount))} logged.`, "success");
    
    // Refresh view
    renderDashboardView();
  };
};

// Bind to window app handle
window.app = window.app || {};
window.app.renderDashboardView = renderDashboardView;
export default renderDashboardView;
